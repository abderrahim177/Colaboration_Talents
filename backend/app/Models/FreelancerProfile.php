<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FreelancerProfile extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'Professional_title',
        'Portfolio',
        'description',
        'Skills',
        'services',
        'Experience_level',
        'Hourly_rate',
        'Availability',
    ];
    public function user(){
        return $this->belongsTo(User::class);
    } 
    public function favouriteBy() {
        return $this->belongsToMany(User::class , 'favourites' , 'freelancer_profile_id' , 'user_id')->withTimestamps();
    }
}
