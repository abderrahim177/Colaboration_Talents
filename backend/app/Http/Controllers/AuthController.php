<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function Register(RegisterRequest $request)
    {
        $Creadintials = $request->validated();
        $user = User::create([
            'name' => $Creadintials['name'],
            'email' => $Creadintials['email'],
            'password' => $Creadintials['password']
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;
        return response()->json([
            'message' => 'User registered successfully',
            'user' => $user,
            'access_token' => $token,
            'token_type' => 'Bearer',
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
        $user = User::where('email', $request->email)->firstOrFail();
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
