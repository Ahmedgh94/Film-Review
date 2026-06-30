<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Movie extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'description',
        'year',
        'genre',
        'poster_url',
        'trailer_url',
    ];


    public function reviews()
    {
        return $this->hasMany(Review::class);
    }


    // Gemiddelde rating helper
    public function averageRating()
    {
        return round($this->reviews()->avg('rating'), 1);
    }
}
