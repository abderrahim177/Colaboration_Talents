<?php

use App\Http\Controllers\AddProfileFreelancerController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ReviewController;
use App\Http\Middleware\RoleMiddleware;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('Register', [AuthController::class, 'Register']);
Route::post('/login', [AuthController::class, 'Login']);

Route::get('/getFreelancers', [AddProfileFreelancerController::class, 'index']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('me', [AuthController::class, 'me']);
    Route::post('/Add_profile', [AddProfileFreelancerController::class, 'store']);
    Route::post('/reviews', [ReviewController::class, 'store']);

    Route::middleware('freelancer')->group(function () {
        // Route::post('/services', [ServiceController::class, 'store']);
        // Route::put('/freelancer/profile', [FreelancerProfileController::class, 'update']);
    });

});
