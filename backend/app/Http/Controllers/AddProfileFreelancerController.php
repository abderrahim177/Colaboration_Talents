<?php

namespace App\Http\Controllers;

use App\Http\Requests\AddProfileFreelancerRequest;
use App\Models\FreelancerProfile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AddProfileFreelancerController extends Controller
{
    public function store(AddProfileFreelancerRequest $request)
    {
        $credentials = $request->validated();

        $user = Auth::user();

        $freelancer = FreelancerProfile::create([
            'user_id' => $user->id,
            'name' => $user->name,
            'location' => $credentials['location'],
            'professional_title' => $credentials['title'],
            'portfolio' => $credentials['portfolio'] ?? null,
            'description' => $credentials['bio'] ?? '',
            'skills' => $credentials['skills'],
            'experience_level' => $credentials['experience'],
            'hourly_rate' => $credentials['hourlyRate'],
            'availability' => $credentials['availability'],
            'services' => $credentials['services'],
            'category' => $credentials['category']
        ]);
        return response()->json([
            'message' => 'Your freelancer profile has been saved successfully.',
            'freelancer' => $freelancer,
        ], 201);
    }

    public function index()
    {
        // نحاولو نجيبو user من Sanctum token
        $user = Auth::guard('sanctum')->user();

        $query = FreelancerProfile::with('user');

        // إلا كان user connecté، نحيدو profile ديالو
        if ($user) {
            $query->where('user_id', '!=', $user->id);
        }

        return response()->json($query->get(), 200);
    }
}
