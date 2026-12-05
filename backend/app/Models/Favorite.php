<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Favorite extends Model
{
    protected $fillable = [
         'freelancer_profiles_id',
        'user_id'
    ];
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function freelancerProfile()
    {
        return $this->belongsTo(FreelancerProfile::class ,'freelancer_profiles_id');
    }
}
