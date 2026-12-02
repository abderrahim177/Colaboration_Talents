<?php

use App\Http\Middleware\RoleMiddleware;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {

    Route::middleware('freelancer')->group(function () {
        // Route::post('/services', [ServiceController::class, 'store']);
        // Route::put('/freelancer/profile', [FreelancerProfileController::class, 'update']);
    });

});
