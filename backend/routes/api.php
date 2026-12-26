<?php

use App\Http\Controllers\AddProfileFreelancerController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ReviewController;
use App\Http\Middleware\RoleMiddleware;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmailVerificationController;
use App\Http\Controllers\FavouritController;

Route::post('/verify-email', [EmailVerificationController::class, 'verify']);
Route::post('/resend-verification-code', [EmailVerificationController::class, 'resend']);
Route::post('Register', [AuthController::class, 'Register'])->middleware('throttle:10,1');
Route::post('/login', [AuthController::class, 'Login']);

Route::get('/getFreelancers', [AddProfileFreelancerController::class, 'index']);

Route::middleware('auth:sanctum')->group(function () {
   Route::post('/favorites', [FavouritController::class, 'store']);
Route::delete('/favorites/{freelancerId}', [FavouritController::class, 'destroy']);
    Route::get('me', [AuthController::class, 'me']);
    Route::post('/Add_profile', [AddProfileFreelancerController::class, 'store']);
    Route::post('/reviews', [ReviewController::class, 'store']);

    Route::middleware('freelancer')->group(function () {
        // Route::post('/services', [ServiceController::class, 'store']);
        // Route::put('/freelancer/profile', [FreelancerProfileController::class, 'update']);
    });

});
