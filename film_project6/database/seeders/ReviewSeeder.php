<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ReviewSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('reviews')->insert([
            // 🎬 Movie 1
            [
                'user_id' => 1,
                'movie_id' => 1,
                'rating' => 9,
                'title' => 'Geweldige film!',
                'body' => 'Deze film overtrof mijn verwachtingen. Geweldig verhaal en acteerwerk.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id' => 2,
                'movie_id' => 1,
                'rating' => 8,
                'title' => 'Indrukwekkend',
                'body' => 'Sterk geacteerd en prachtig gefilmd. Een aanrader voor iedereen.',
                'created_at' => now(),
                'updated_at' => now(),
            ],

            // 🎬 Movie 2
            [
                'user_id' => 3,
                'movie_id' => 2,
                'rating' => 7,
                'title' => 'Goed, maar niet perfect',
                'body' => 'Het was vermakelijk, maar had korter kunnen zijn.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id' => 4,
                'movie_id' => 2,
                'rating' => 6,
                'title' => 'Middelmatig',
                'body' => 'Niet slecht, maar ook niet bijzonder. Ik had meer verwacht.',
                'created_at' => now(),
                'updated_at' => now(),
            ],

            // 🎬 Movie 3
            [
                'user_id' => 5,
                'movie_id' => 3,
                'rating' => 10,
                'title' => 'Meesterwerk',
                'body' => 'Een van de beste films die ik ooit heb gezien. Alles klopt gewoon.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id' => 6,
                'movie_id' => 3,
                'rating' => 9,
                'title' => 'Prachtig en emotioneel',
                'body' => 'Deze film raakte me echt. De soundtrack was fenomenaal.',
                'created_at' => now(),
                'updated_at' => now(),
            ],

            // 🎬 Movie 4
            [
                'user_id' => 7,
                'movie_id' => 4,
                'rating' => 8,
                'title' => 'Erg goed',
                'body' => 'Er veel van genoten, hoewel sommige delen wat traag waren.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_id' => 8,
                'movie_id' => 4,
                'rating' => 9,
                'title' => 'Topfilm!',
                'body' => 'Zeer spannend en goed in elkaar gezet. Absoluut de moeite waard.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
