<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = [
        'user_id' , 
        'freelancer_profile_id',
        'rating',
        'comment'
    ];

    public function user(){
        return $this->belongsTo(User::class , 'user_id');
    }

    public function freelancerProfile(){
        return $this->belongsTo(freelancerProfile::class , 'freelancer_profile_id');
    }
}
