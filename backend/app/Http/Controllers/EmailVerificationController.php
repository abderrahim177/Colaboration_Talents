<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\EmailVerificationCode;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;

class EmailVerificationController extends Controller
{
    public function verify(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email'],
            'code' => ['required', 'digits:6'],
        ]);

        // Find the user using the email entered during registration
        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'message' => 'Invalid verification request.'
            ], 404);
        }

        if ($user->email_verified_at) {
            return response()->json([
                'message' => 'Email already verified.'
            ], 422);
        }

        $verification = EmailVerificationCode::where(
            'user_id',
            $user->id
        )->first();

        if (!$verification || $verification->expires_at->isPast()) {
            return response()->json([
                'message' => 'Verification code expired. Please request a new code.'
            ], 422);
        }

        if ($verification->attempts >= 5) {
            return response()->json([
                'message' => 'Too many attempts. Please request a new code.'
            ], 429);
        }

        if (!Hash::check($request->code, $verification->code_hash)) {
            $verification->increment('attempts');

            return response()->json([
                'message' => 'The verification code is incorrect.'
            ], 422);
        }

        $user->forceFill([
            'email_verified_at' => now(),
        ])->save();

        $verification->delete();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Email verified successfully.',
            'access_token' => $token,
            'user' => $user,
        ], 200);
    }

    public function resend(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email'],
        ]);

        // Get the email entered by the user
        $user = User::where('email', $request->email)->first();

        if (!$user || $user->email_verified_at) {
            return response()->json([
                'message' => 'Unable to resend verification code.'
            ], 422);
        }

        $verification = EmailVerificationCode::where(
            'user_id',
            $user->id
        )->first();

        // Wait 60 seconds before sending another code
        if (
            $verification &&
            $verification->created_at->gt(now()->subSeconds(60))
        ) {
            return response()->json([
                'message' => 'Please wait 60 seconds before requesting another code.'
            ], 429);
        }

        // Generate a new 6-digit code
        $code = (string) random_int(100000, 999999);

        EmailVerificationCode::updateOrCreate(
            ['user_id' => $user->id],
            [
                'code_hash' => Hash::make($code),
                'expires_at' => now()->addMinutes(5),
                'attempts' => 0,
            ]
        );

        // Send the code to THIS USER'S email
        Mail::raw(
            "Your CoLab verification code is: {$code}\n\nThis code expires in 5 minutes.",
            function ($message) use ($user) {
                $message->to($user->email)
                    ->subject('CoLab Email Verification');
            }
        );

        return response()->json([
            'message' => 'A new verification code has been sent.'
        ], 200);
    }
}
