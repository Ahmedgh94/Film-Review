import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import CommentList from "../Review/CommentList";
import CommentForm from "../Review/CommentForm";
import "./MovieDetails.css";
import { apiRequest, assetUrl } from "../../api";

const MovieDetails = ({ user }) => {
  const { id } = useParams();
  const movieId = Number(id);

  const [movie, setMovie] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMoviePage = async () => {
      setLoading(true);
      setError("");

      try {
        const [movieData, reviewData] = await Promise.all([
          apiRequest(`/movies/${movieId}`),
          apiRequest(`/movies/reviews/${movieId}`),
        ]);

        setMovie(movieData);
        setComments(reviewData.reviews || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadMoviePage();
  }, [movieId]);

  const addComment = async ({ title, body, rating }) => {
    if (!user) {
      setError("Je moet inloggen voordat je een review kunt plaatsen.");
      return;
    }

    try {
      const saved = await apiRequest("/reviews", {
        method: "POST",
        body: JSON.stringify({
          movie_id: movieId,
          rating,
          title,
          body,
        }),
      });

      setComments((prev) => {
        const withoutExisting = prev.filter((comment) => comment.id !== saved.id);
        return [saved, ...withoutExisting];
      });
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteComment = async (id) => {
    try {
      await apiRequest(`/reviews/${id}`, { method: "DELETE" });
      setComments((prev) => prev.filter((comment) => comment.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const editComment = async (id, updates) => {
    try {
      const updated = await apiRequest(`/reviews/${id}`, {
        method: "PATCH",
        body: JSON.stringify(updates),
      });

      setComments((prev) =>
        prev.map((comment) => (comment.id === id ? updated : comment))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <section className="movie_details_page">Laden...</section>;
  }

  if (error && !movie) {
    return <section className="movie_details_page">{error}</section>;
  }

  const title = movie.title || movie.original_title || "Filmdetails";
  const description = movie.description || movie.overview || "";

  return (
    <section className="movie_details_page">
      <div className="details_header">
        <Link to="/" className="back_link">
          Terug
        </Link>
        <h2 className="title">{title}</h2>
      </div>

      {error && <p className="details_error">{error}</p>}

      <div className="details_body">
        <img
          className="poster_large"
          src={assetUrl(movie.poster_url || movie.poster_path)}
          alt={`${title} poster`}
        />
        <div className="meta">
          <p>
            <strong>Jaar:</strong> {movie.year || movie.release_date || "Onbekend"}
          </p>
          <p>
            <strong>Genre:</strong> {movie.genre || "Onbekend"}
          </p>
          {movie.trailer_url && (
            <p>
              <a href={movie.trailer_url} target="_blank" rel="noreferrer">
                Bekijk trailer
              </a>
            </p>
          )}
          <p className="overview">{description}</p>
        </div>
      </div>

      <div className="comments_section">
        <h3>Reviews</h3>
        {user ? (
          <CommentForm addComment={addComment} />
        ) : (
          <p className="login-hint">Log in om je review toe te voegen.</p>
        )}
        <CommentList
          comments={comments}
          onDelete={deleteComment}
          onEdit={editComment}
          currentUser={user}
        />
      </div>
    </section>
  );
};

export default MovieDetails;
