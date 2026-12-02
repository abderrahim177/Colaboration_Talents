<?php

use App\Http\Controllers\AuthController;
use App\Http\Middleware\RoleMiddleware;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
Route::post('Register' , [AuthController::class , 'Register']);
Route::post('/login' , [AuthController::class , 'Login']);
Route::middleware('auth:sanctum')->group(function () {
    Route::get('me' , [AuthController::class , 'me']);
    Route::middleware('freelancer')->group(function () {
        // Route::post('/services', [ServiceController::class, 'store']);
        // Route::put('/freelancer/profile', [FreelancerProfileController::class, 'update']);
    });

});
