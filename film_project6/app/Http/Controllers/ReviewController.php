<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Movie;
use App\Models\Review;

class ReviewController extends Controller
{
    public function getReviewsPerUser($id)
    {
        $user = User::findOrFail($id);
        $reviews = $user->reviews()->with('movie')->latest()->get();

        return response()->json([
            'user' => $user,
            'reviews' => $reviews
        ]);
    }

    public function getReviewsPerMovie(Request $request, $id)
    {
        $movie = Movie::findOrFail($id);
        $sort = $request->query('sort', 'desc');

        if (!in_array($sort, ['asc', 'desc'])) {
            $sort = 'desc';
        }

        $reviews = $movie->reviews()
            ->with('user')
            ->orderBy('rating', $sort)
            ->latest()
            ->get();

        return response()->json([
            'movie' => $movie,
            'reviews' => $reviews,
            'sort' => $sort,
        ]);
    }

    public function storeReview(Request $request)
    {
        $validatedData = $request->validate([
            'movie_id' => 'required|exists:movies,id',
            'rating' => 'required|integer|min:1|max:10',
            'title' => 'nullable|string|max:255',
            'body' => 'required|string',
        ]);

        $validatedData['user_id'] = $request->user()->id;

        $review = Review::updateOrCreate(
            [
                'user_id' => $validatedData['user_id'],
                'movie_id' => $validatedData['movie_id'],
            ],
            $validatedData
        );

        $review->load('user');

        return response()->json($review, 201);
    }

    public function update(Request $request, Review $review)
    {
        if ($request->user()->id !== $review->user_id && !$request->user()->isAdmin()) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validatedData = $request->validate([
            'rating' => 'sometimes|required|integer|min:1|max:10',
            'title' => 'nullable|string|max:255',
            'body' => 'sometimes|required|string',
        ]);

        $review->update($validatedData);
        $review->load('user');

        return response()->json($review);
    }

    public function destroy(Request $request, Review $review)
    {
        if ($request->user()->id !== $review->user_id && !$request->user()->isAdmin()) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $review->delete();

        return response()->noContent();
    }
}
