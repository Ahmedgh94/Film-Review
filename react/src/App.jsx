import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // استخدام Router هنا
import Movielist from "./components/Movielist/Movielist";
import MovieDetails from "./components/MovieDetails/MovieDetails";
import Login_signup from "./components/Login/Login_signup";
import Overons from "./components/Overpage/Overons";
import Navbar from "./components/Navbar/Navbar";
import "./App.css";
import { clearStoredAuth, getStoredAuth } from "./api";

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const auth = getStoredAuth();
    if (auth?.user) setUser(auth.user);
  }, []);

  const handleAuthSuccess = ({ user }) => {
    setUser(user);
  };

  const handleLogout = () => {
    setUser(null);
    clearStoredAuth();
  };

  return (
    <Router>
      <div className="app">
      
        <Navbar user={user} onLogout={handleLogout} />

        <Routes>
          <Route path="/" element={<Movielist />} />
          <Route path="/movie/:id" element={<MovieDetails user={user} />} />
          <Route
            path="/Login"
            element={<Login_signup onAuth={handleAuthSuccess} />}
          />
          <Route path="/Overons" element={<Overons />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
