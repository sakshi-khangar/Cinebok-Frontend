import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminMovies.css";

const AdminMovies = () => {
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);

  const [name, setName] = useState("");
  const [city, setCity] = useState("Nagpur");
  const [language, setLanguage] = useState("Hindi");
  const [genre, setGenre] = useState("Action");
  const [rating, setRating] = useState("");
  const [poster, setPoster] = useState("");

  const [description, setDescription] = useState("");
  const [trailer, setTrailer] = useState("");

  const [heroSlider, setHeroSlider] = useState(false);

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/movies");
      setMovies(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleAddOrUpdateMovie = async () => {
    if (!name || !rating || !poster) {
      alert("Please fill all fields");
      return;
    }

    if (heroSlider && (!description || !trailer)) {
      alert("Hero Slider movie needs Description and Trailer");
      return;
    }

    const movieData = {
      title: name,
      city,
      language,
      genre,
      rating: Number(rating),
      poster,
      description,
      trailer,
      heroSlider,
    };

    try {
      if (editId) {
        await axios.put(
          `http://localhost:8080/api/movies/${editId}`,
          movieData
        );
        alert("Movie Updated ✅");
      } else {
        await axios.post(
          "http://localhost:8080/api/movies",
          movieData
        );
        alert("Movie Added ✅");
      }

      fetchMovies();

      setEditId(null);
      setName("");
      setRating("");
      setPoster("");
      setCity("Nagpur");
      setLanguage("Hindi");
      setGenre("Action");
      setHeroSlider(false);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeleteMovie = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await axios.delete(`http://localhost:8080/api/movies/${id}`);
      alert("Movie Deleted ✅");
      fetchMovies();
    } catch (err) {
      console.log(err);
      alert("Delete failed: " + (err.response?.data || err.message));
    }
};

  const handleEditMovie = (movie) => {
    setEditId(movie.id);
    setName(movie.title);
    setCity(movie.city);
    setLanguage(movie.language);
    setGenre(movie.genre);
    setRating(movie.rating);
    setPoster(movie.poster);
    setHeroSlider(movie.heroSlider);
  };

  return (
    <div className="admin-container">

      <div className="admin-header">
        <h1>🎬 Manage Movies</h1>

        <button
          onClick={() => navigate(-1)}
          className="back-btn"
        >
          Back
        </button>
      </div>

      <div className="form-container">
        <div className="form-grid">

          <input
            type="text"
            placeholder="Movie Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option>Nagpur</option>
            <option>Mumbai</option>
            <option>Pune</option>
          </select>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>Hindi</option>
            <option>Marathi</option>
            <option>English</option>
          </select>

          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option>Action</option>
            <option>Comedy</option>
            <option>Drama</option>
            <option>Romance</option>
            <option>Thriller</option>
          </select>

          <input
            type="number"
            placeholder="Rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />

          <input
            type="text"
            placeholder="Poster URL"
            value={poster}
            onChange={(e) => setPoster(e.target.value)}
          />

          <div>
            <label className="hero-checkbox">
              <input
                type="checkbox"
                checked={heroSlider}
                onChange={(e) => setHeroSlider(e.target.checked)}
              />
              Show In Hero Slider
            </label>

            {heroSlider && (
              <div className="hero-extra">
                <input
                  type="text"
                  placeholder="Movie Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Trailer URL"
                  value={trailer}
                  onChange={(e) => setTrailer(e.target.value)}
                />
              </div>
            )}
          </div>

          <button onClick={handleAddOrUpdateMovie}>
            {editId ? "Update Movie" : "Add Movie"}
          </button>

        </div>
      </div>

      <div className="movies-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">

            <img src={movie.poster} alt={movie.title} />

            <h3>{movie.title}</h3>

            <p>{movie.city} | {movie.language}</p>

            <p>🎭 {movie.genre}</p>

            <p>⭐ {movie.rating}</p>

            <button onClick={() => handleEditMovie(movie)}>
              Edit
            </button>

            <button onClick={() => handleDeleteMovie(movie.id)}>
              Delete
            </button>

          </div>
        ))}
      </div>

    </div>
  );
};

export default AdminMovies;