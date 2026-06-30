<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class MovieSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('movies')->insert([
            [
                'title' => 'The Shawshank Redemption',
                'genre' => 'Drama',
                'slug' => Str::slug('The Shawshank Redemption'),
                'description' => 'Twee gevangenen bouwen in de loop der jaren een hechte band op en vinden uiteindelijk verlossing door daden van menselijke goedheid.',
                'year' => 1994,
                'poster_url' => './assets/shawshank.jpg',
                'trailer_url' => 'https://www.youtube.com/watch?v=6hB3S9bIaco',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'The Godfather',
                'genre' => 'Misdaad',
                'slug' => Str::slug('The Godfather'),
                'description' => 'De ouder wordende patriarch van een maffiafamilie draagt de leiding over zijn geheime imperium over aan zijn terughoudende zoon.',
                'year' => 1972,
                'poster_url' => './assets/godfather.jpg',
                'trailer_url' => 'https://www.youtube.com/watch?v=sY1S34973zA',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Inception',
                'genre' => 'Sciencefiction',
                'slug' => Str::slug('Inception'),
                'description' => 'Een dief die bedrijfsgeheimen steelt via droomtechnologie krijgt de opdracht om een idee te planten in het brein van een CEO.',
                'year' => 2010,
                'poster_url' => './assets/inception.jpg',
                'trailer_url' => 'https://www.youtube.com/watch?v=YoHD9XEInc0',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Parasite',
                'genre' => 'Thriller',
                'slug' => Str::slug('Parasite'),
                'description' => 'Hebzucht en klassenverschillen bedreigen de nieuw gevormde relatie tussen de rijke familie Park en de arme familie Kim.',
                'year' => 2019,
                'poster_url' => './assets/parasite.jpg',
                'trailer_url' => 'https://www.youtube.com/watch?v=5xH0HfJHsaY',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
