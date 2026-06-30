<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('users')->insert([
            [
                'name' => 'Jan Jansen',
                'email' => 'jan@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Lisa Vermeer',
                'email' => 'lisa@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Bram Willems',
                'email' => 'bram@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Noa de Vries',
                'email' => 'noa@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Timo Bakker',
                'email' => 'timo@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Sophie Meijer',
                'email' => 'sophie@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Mohammed Yilmaz',
                'email' => 'ahmed@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Emma Vos',
                'email' => 'emma@example.com',
                'password' => Hash::make('password'),
            ],
        ]);
    }
}
