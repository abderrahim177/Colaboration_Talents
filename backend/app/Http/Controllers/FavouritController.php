<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Favorite;
use App\Models\FreelancerProfile;
use Illuminate\Support\Facades\Auth;
class FavouritController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'freelancer_profile_id' => [
                'required',
                'integer',
                'exists:freelancer_profiles,id',
            ],
        ]);

        $user = Auth::user();

        $freelancer = FreelancerProfile::findOrFail(
            $request->freelancer_profile_id
        );

        if ($freelancer->user_id === $user->id) {
            return response()->json([
                'message' => 'You cannot save your own profile.',
            ], 403);
        }

        $favorite = Favorite::firstOrCreate([
            'user_id' => $user->id,
            'freelancer_profiles_id' => $freelancer->id,
        ]);

        return response()->json([
            'message' => 'Freelancer saved successfully.',
            'is_favorite' => true,
            'favorite' => $favorite,
        ], 200);
    }

    public function destroy($freelancerId)
    {
        $user = Auth::user();

        $favorite = Favorite::where('user_id', $user->id)
            ->where('freelancer_profiles_id', $freelancerId)
            ->first();

        if (!$favorite) {
            return response()->json([
                'message' => 'Favorite not found.',
            ], 404);
        }

        $favorite->delete();

        return response()->json([
            'message' => 'Freelancer removed from favorites.',
            'is_favorite' => false,
        ], 200);
    }
    public function index()
    {
        $user = Auth::guard('sanctum')->user();

        $freelancers = FreelancerProfile::with('user')
            ->withCount([
                'favorites as is_favorite' => function ($query) use ($user) {
                    $query->where('user_id', $user?->id ?? 0);
                }
            ])
            ->when($user, function ($query) use ($user) {
                $query->where('user_id', '!=', $user->id);
            })
            ->get();

        return response()->json($freelancers, 200);
    }
}
