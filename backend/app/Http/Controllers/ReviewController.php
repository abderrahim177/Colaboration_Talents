<?php

namespace App\Http\Controllers;

use App\Http\Requests\ReviewRequest;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReviewController extends Controller
{
    public function store(ReviewRequest $request){
        $validated = $request->validated();
        
        $review = Review::create([
        'user_id' => Auth::id(),
        'freelancer_profile_id' => $validated['freelancer_profile_id'],
        'rating' => $validated['rating'],
        'comment' => $validated['comment'],
    ]);

    return response()->json([
        'message' => 'Review submitted successfully.',
        'review' => $review,
    ], 201);
    }
}
