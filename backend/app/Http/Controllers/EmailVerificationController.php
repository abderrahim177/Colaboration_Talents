<?php

namespace App\Http\Controllers;

use App\Mail\VerificationCodeMail;
use App\Models\EmailVerificationCode;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;

class EmailVerificationController extends Controller
{
    /**
     * Create a fresh code for the user and email it.
     *
     * Returns true when the mail was handed to the mailer. The code itself is
     * never returned, logged or stored in clear text.
     */
    public function issue(User $user): bool
    {
        if ($user->email_verified_at) {
            return false;
        }

        $code = $this->generateCode();

        EmailVerificationCode::updateOrCreate(
            ['user_id' => $user->id],
            [
                'code_hash' => Hash::make($code),
                'expires_at' => now()->addMinutes($this->setting('expiry_minutes')),
                'attempts' => 0,
                'last_sent_at' => now(),
            ]
        );

        return $this->sendCode($user, $code);
    }

    /**
     * POST /api/verify-email
     */
    public function verify(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email' => ['required', 'email', 'max:255'],
            'code' => ['required', 'digits:'.$this->setting('length')],
        ]);

        $email = strtolower(trim($data['email']));
        $throttleKey = 'verify-email:'.$email.'|'.$request->ip();

        if (RateLimiter::tooManyAttempts($throttleKey, $this->setting('max_verifies_per_hour'))) {
            return $this->tooManyRequests(
                'rate_limited',
                'Too many verification attempts. Please try again later.',
                RateLimiter::availableIn($throttleKey)
            );
        }

        RateLimiter::hit($throttleKey, 3600);

        $user = User::where('email', $email)->first();

        if (! $user) {
            return response()->json([
                'message' => 'This verification request is not valid.',
                'code' => 'verification_not_found',
            ], 404);
        }

        if ($user->email_verified_at) {
            return response()->json([
                'message' => 'This email is already verified. You can sign in.',
                'code' => 'email_already_verified',
            ], 409);
        }

        $verification = EmailVerificationCode::where('user_id', $user->id)->first();

        if (! $verification) {
            return response()->json([
                'message' => 'We have no active code for this email. Request a new code.',
                'code' => 'code_expired',
            ], 422);
        }

        if ($verification->expires_at->isPast()) {
            return response()->json([
                'message' => 'This code has expired. Request a new code.',
                'code' => 'code_expired',
            ], 422);
        }

        if ($verification->attempts >= $this->setting('max_attempts')) {
            return $this->tooManyRequests(
                'too_many_attempts',
                'Too many wrong attempts on this code. Request a new code.',
                $this->secondsUntil($verification->expires_at)
            );
        }

        if (! Hash::check($data['code'], $verification->code_hash)) {
            $verification->increment('attempts');
            $attemptsLeft = max(0, $this->setting('max_attempts') - $verification->attempts);

            if ($attemptsLeft === 0) {
                return $this->tooManyRequests(
                    'too_many_attempts',
                    'Too many wrong attempts on this code. Request a new code.',
                    $this->secondsUntil($verification->expires_at)
                );
            }

            return response()->json([
                'message' => 'That code is not correct. Check the email and try again.',
                'code' => 'code_invalid',
                'attempts_left' => $attemptsLeft,
            ], 422);
        }

        $user->forceFill(['email_verified_at' => now()])->save();

        // A code is single use: it is gone the moment it works.
        $verification->delete();

        RateLimiter::clear($throttleKey);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Email verified successfully.',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user->fresh(),
        ], 200);
    }

    /**
     * POST /api/resend-verification-code
     */
    public function resend(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email' => ['required', 'email', 'max:255'],
        ]);

        $email = strtolower(trim($data['email']));
        $user = User::where('email', $email)->first();

        if (! $user) {
            return response()->json([
                'message' => 'We could not find an account waiting for this email.',
                'code' => 'verification_not_found',
            ], 404);
        }

        if ($user->email_verified_at) {
            return response()->json([
                'message' => 'This email is already verified. You can sign in.',
                'code' => 'email_already_verified',
            ], 409);
        }

        $cooldown = $this->setting('resend_cooldown_seconds');
        $existing = EmailVerificationCode::where('user_id', $user->id)->first();

        if ($existing && $existing->last_sent_at && $existing->last_sent_at->gt(now()->subSeconds($cooldown))) {
            $wait = $cooldown - (int) $existing->last_sent_at->diffInSeconds(now());

            return $this->tooManyRequests(
                'resend_cooldown',
                'Please wait '.max(1, $wait).' seconds before requesting another code.',
                max(1, $wait)
            );
        }

        $limitKey = 'resend-verification:'.$email;

        if (RateLimiter::tooManyAttempts($limitKey, $this->setting('max_resends_per_hour'))) {
            return $this->tooManyRequests(
                'rate_limited',
                'Too many codes requested for this email. Please try again later.',
                RateLimiter::availableIn($limitKey)
            );
        }

        RateLimiter::hit($limitKey, 3600);

        $sent = $this->issue($user);

        return response()->json([
            'message' => $sent
                ? 'A new verification code is on its way to your inbox.'
                : 'We could not send the email right now. Please try again in a moment.',
            'code' => $sent ? 'code_sent' : 'send_failed',
            'retry_after' => $cooldown,
            'expires_in' => $this->setting('expiry_minutes') * 60,
        ], $sent ? 200 : 503);
    }

    private function sendCode(User $user, string $code): bool
    {
        try {
            Mail::to($user->email)->send(
                new VerificationCodeMail($user, $code, $this->setting('expiry_minutes'))
            );

            return true;
        } catch (\Throwable $exception) {
            // A mail server that is down must not swallow the registration:
            // the account exists and the user can ask for a new code.
            Log::error('Verification code email could not be sent.', [
                'user_id' => $user->id,
                'error' => $exception->getMessage(),
            ]);

            return false;
        }
    }

    private function generateCode(): string
    {
        $length = $this->setting('length');
        $max = (10 ** $length) - 1;

        return str_pad((string) random_int(0, $max), $length, '0', STR_PAD_LEFT);
    }

    private function setting(string $key): int
    {
        return (int) config('email_verification.'.$key);
    }

    private function secondsUntil(\Illuminate\Support\Carbon $moment): int
    {
        return max(1, (int) now()->diffInSeconds($moment, false));
    }

    private function tooManyRequests(string $code, string $message, int $retryAfter): JsonResponse
    {
        return response()->json([
            'message' => $message,
            'code' => $code,
            'retry_after' => max(1, $retryAfter),
        ], 429);
    }
}
