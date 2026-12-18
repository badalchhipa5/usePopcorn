import { useEffect, useState } from "react";

import getApiErrorMessage from "../errors/getAPIErrors";
import RatingComponent from "./RatingComponent";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY?.trim();

const MovieDetails = ({ id, onAddToWatchedMovies, onBackClick, reviewed }) => {
  const [movie, setMovie] = useState({});
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(null);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setIsError("");

        if (!API_KEY) {
          setMovie([]);
          setIsError(
            "OMDb API key is missing. Add VITE_OMDB_API_KEY to .env.local and restart the dev server.",
          );
          return;
        }

        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${encodeURIComponent(API_KEY)}&i=${id}`,
        );
        if (!res.ok) {
          throw new Error(
            "Unable to reach the movie service. Please try again.",
          );
        }

        const data = await res.json();

        if (data.Response === "False") {
          setMovie([]);
          setIsError(getApiErrorMessage(data));
          return;
        }

        setMovie(data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setIsError(
          err instanceof Error
            ? err.message
            : "Unable to load movies. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const handleAddToWatchList = () => {
    onAddToWatchedMovies({
      imdbRating: movie.imdbRating,
      poster: movie.Poster,
      title: movie.Title,
      runtime: movie.Runtime,
      rating,
      imdbID: movie.imdbID,
    });
  };

  return (
    <div className="details">
      {loading && <p className="loader">loading...</p>}
      {!loading && !isError && movie && (
        <>
          <header>
            <button className="btn-back" onClick={onBackClick}>
              ←
            </button>
            <img src={movie.Poster} alt="  " />
            <div className="details-overview">
              <h2>{movie.Title}</h2>
              <p>
                {movie.Runtime} • {movie.Released}
              </p>
              <p>{movie.Genre}</p>
              <p>
                <span>⭐️</span>
                {movie.imdbRating} IMDb rating
              </p>
            </div>
          </header>
          <section>
            <div className="rating">
              {reviewed ? (
                `You rated with movie ${reviewed.rating} ⭐️`
              ) : (
                <>
                  <RatingComponent
                    size={24}
                    maxStars={10}
                    starCount={10}
                    onRating={(count) => setRating(count)}
                    defaultRating={rating}
                  />

                  {rating > 0 && !reviewed && (
                    <button className="btn-add" onClick={handleAddToWatchList}>
                      + Add to list
                    </button>
                  )}
                </>
              )}
            </div>

            <p>{movie.Plot}</p>
            <p>Starring: {movie.Actors}</p>
            <p>Directed by {movie.Director}</p>
          </section>
        </>
      )}
      {!loading && isError && <p className="error">{isError}</p>}
    </div>
  );
};

export default MovieDetails;
