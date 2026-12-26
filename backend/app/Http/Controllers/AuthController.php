<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Models\EmailVerificationCode;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function Register(RegisterRequest $request)
    {
        $credentials = $request->validated();

        $user = User::create([
            'name' => $credentials['name'],
            'email' => strtolower($credentials['email']),
            'password' => $credentials['password'],
        ]);

        // The account exists but stays locked until the code below is entered
        // back on /verify-email, so no access token is handed out here.
        $sent = app(EmailVerificationController::class)->issue($user);

        return response()->json([
            'message' => $sent
                ? 'Account created. We sent a verification code to your email.'
                : 'Account created, but we could not send the verification email. Use "resend code" to try again.',
            'user' => $user,
            'requires_email_verification' => true,
            'verification_sent' => $sent,
            'resend_after' => (int) config('email_verification.resend_cooldown_seconds'),
            'expires_in' => (int) config('email_verification.expiry_minutes') * 60,
        ], 201);
    }

    public function Login(LoginRequest $request)
    {
        $credentials = $request->validated();

        // Verifier email o password
        if (!Auth::attempt($credentials)) {
            return response()->json([
                'message' => 'votre information est incorrecte !'
            ], 401);
        }

        $user = User::where('email', $credentials['email'])->firstOrFail();

        if (! $user->email_verified_at) {
            // A real gate: no token until the emailed code is confirmed. A fresh
            // code goes out when the resend cooldown allows, so an unverified
            // account is never stuck without a way back in.
            $cooldown = (int) config('email_verification.resend_cooldown_seconds');
            $existing = EmailVerificationCode::where('user_id', $user->id)->first();
            $sent = false;

            if (! $existing || ! $existing->last_sent_at || $existing->last_sent_at->lte(now()->subSeconds($cooldown))) {
                $sent = app(EmailVerificationController::class)->issue($user);
            }

            return response()->json([
                'message' => 'Confirm your email address before signing in. We sent you a verification code.',
                'code' => 'email_unverified',
                'email' => $user->email,
                'verification_sent' => $sent,
                'resend_after' => $cooldown,
            ], 403);
        }

        // Delete les anciens tokens (Optionnel)
        $user->tokens()->delete();
        // Kriya token jdid
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login success',
            'access_token' => $token,
        ], 200);
    }

    public function me(Request $request)
    {
        $user = $request->user();

        return response()->json([
            'user' => $user
        ], 200);
    }
}
