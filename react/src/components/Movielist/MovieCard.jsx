import React from 'react';
import './MovieCard.css';
import Star from '../../assets/star.png';
import { assetUrl } from '../../api';

const MovieCard = ({ movie }) => {
  const title = movie.title || movie.original_title || 'Film zonder titel';
  const year = movie.year || movie.release_date || '';
  const rating = movie.reviews_avg_rating || movie.vote_average || movie.rating || 'Nieuw';
  const description = movie.description || movie.overview || '';

  return (
    <article className="movie_card">
      <img
        src={assetUrl(movie.poster_url || movie.poster_path)}
        alt={`Poster van ${title}`}
        className="movie_poster"
      />

      <div className="movie_details">
        <h3 className="movie_details_heading">{title}</h3>
        <div className="align_center movie_date_rate">
          <p>{year}</p>
          <p>
            {rating} <img src={Star} alt="beoordeling icoon" className="card-emoji" />
          </p>
        </div>

        <p className="movie_description">
          {description.length > 100 ? `${description.slice(0, 100)}...` : description}
        </p>
      </div>
    </article>
  );
};

export default MovieCard;
