<?php

namespace App\Http\Controllers;

use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function Register(RegisterRequest $request){
        $Creadintials = $request->validated();
        $user = User::create([
            
        ]);
    }
}
