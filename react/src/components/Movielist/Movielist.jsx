import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
import "./Movielist.css";
import Fire from "../../assets/fire.png";
import MovieCard from "./MovieCard";
import { apiRequest } from "../../api";

const Movielist = () => {
  const [movies, setMovies] = useState([]);
  const [user, setUser] = useState(null); // Current logged-in user

  useEffect(() => {
    const saved = localStorage.getItem("movieapp_user");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {}
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    const data = await apiRequest("/movies");
    setMovies(data.movies || []);
  };

  return (
    <section className="movie_list">
      <header className="align_center movie_list_header">
        <h2 className="align_center movie_list_heading">
          Populair
          <img src={Fire} alt="vuur icoon" className="navbar_emoji" />
        </h2>
      </header>

      <div className="movie_cards">
        {movies.map((movie) => (
          <div key={movie.id} className="movie_card_container">
            <Link to={`/movie/${movie.id}`} className="movie_card_link">
              <MovieCard movie={movie} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Movielist;
