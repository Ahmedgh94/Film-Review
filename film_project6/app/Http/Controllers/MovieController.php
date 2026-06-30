<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Movie;
use Illuminate\Http\Request;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Support\Str;

class MovieController extends Controller
{
    use AuthorizesRequests;

    public function index(Request $r)
    {
        $sortBy = $r->query('sort', 'title');

        if (!in_array($sortBy, ['title', 'year', 'genre'])) {
            $sortBy = 'title';
        }

        $movies = Movie::withAvg('reviews', 'rating')->orderBy($sortBy)->get();

        return response()->json([
            'sort_by' => $sortBy,
            'movies' => $movies,
        ]);
    }


    public function show($id)
    {
        return Movie::withAvg('reviews', 'rating')->findOrFail($id);
    }


    public function store(Request $r)
{
    $this->authorize('create', Movie::class);
    $data = $r->validate([
        'title' => 'required|string',
        'genre' => 'required|string',
        'description' => 'nullable|string',
        'year' => 'nullable|integer',
        'poster_url' => 'nullable|string',
        'trailer_url' => 'nullable|string', 
    ]);
    $data['slug'] = Str::slug($data['title']) . '-' . uniqid();
    $movie = Movie::create($data);
    return response()->json($movie, 201);
}

public function update($id, Request $r)
{
    $movie = Movie::findOrFail($id);
    $validatedData = $r->validate([
        'title' => 'required|string',
        'genre' => 'required|string',
        'description' => 'nullable|string',
        'year' => 'nullable|integer',
        'poster_url' => 'nullable|string',
        'trailer_url' => 'nullable|string', 
    ]);
    $movie->update($validatedData);
    return response()->json($movie, 201);
}

}
