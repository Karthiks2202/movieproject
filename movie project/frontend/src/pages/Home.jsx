import { useState } from "react";
import "./Home.css";

function Home() {

  const [title, setTitle] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const searchMovie = async () => {

    try {

      setError("");

      const response = await fetch(
        `http://127.0.0.1:8000/movies/search?title=${title}`
      );

      const data = await response.json();

      console.log(data);

      if (data.Response === "False") {

        setMovies([]);
        setError("Movie not found 😳");

      } else {

        setMovies(data.Search);

      }

    } catch (err) {

      console.log(err);
      setError("Server Error");

    }
  };

  return (

    <div className="container">

      <h1 className="title">
        🎬 Movie Search App
      </h1>

      {/* Search Box */}
      <div>

        <input
          className="input search-input"
          type="text"
          placeholder="Enter movie name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          className="button"
          onClick={searchMovie}
        >
          Search
        </button>

      </div>

      {/* Error */}
      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {/* Movies */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          marginTop: "30px",
        }}
      >

        {movies.map((movie) => (

          <div
            className="movie-card"
            key={movie.imdbID}
          >

            {movie.Poster !== "N/A" && (

              <img
                className="movie-poster"
                src={movie.Poster}
                alt={movie.Title}
              />

            )}

            <h2 className="movie-title">
              {movie.Title}
            </h2>

            <p className="movie-info">
              📅 {movie.Year}
            </p>

            <p className="movie-info">
              🎥 {movie.Type}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Home;