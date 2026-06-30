import React from "react";
import "./Navbar.css";
import Film from "../../assets/film-reel.png";
import Star from "../../assets/glowing-star.png";
import Party from "../../assets/partying-face.png";
import { Link } from "react-router-dom";

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <h1>MovieReview</h1>

      <div className="navbar_links">
        <Link to="/">
          Startpagina <img src={Film} alt="film icoon" className="navbar_emoji" />
        </Link>
        <Link to="/Overons">
          Over ons <img src={Star} alt="ster icoon" className="navbar_emoji" />
        </Link>

        {user ? (
          <button className="auth-btn" onClick={onLogout}>
            Uitloggen
          </button>
        ) : (
          <Link to="/Login">
            <button className="auth-btn">
              Inloggen / Registreren <img src={Party} alt="feest icoon" className="navbar_emoji" />
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
