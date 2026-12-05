<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FreelancerProfile extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'professional_title',
        'portfolio',
        'description',
        'skills',
        'services',
        'experience_level',
        'hourly_rate',
        'availability',
        'category',
    ];

    protected $casts = [
        'skills' => 'array',
        'services' => 'array',
        'hourly_rate' => 'decimal:2',
    ];
    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function favouriteBy()
    {
        return $this->belongsToMany(User::class, 'favourites', 'freelancer_profile_id', 'user_id')->withTimestamps();
    }

    public function favourites()
    {
        return $this->hasMany(Favorite::class, 'freelancer_profile_id');
    }
    public function favorite()
    {
        return $this->hasMany(Favorite::class);
    }
}
