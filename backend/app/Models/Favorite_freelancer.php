<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Favorite_freelancer extends Model
{
    protected $fillable = [
        'user_id',
        'freelancer_id'
    ];

    public function user() {
        return $this->belongsToMany(User::class);
    }

    public function freelancer(){
        return $this->belongsToMany(FreelancerProfile::class);
    }
}
