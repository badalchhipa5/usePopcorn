import { useEffect, useState } from "react";

import { v4 as uuid } from "uuid";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY?.trim();

const getApiErrorMessage = (data) => {
  const error = data?.Error ?? "The movie service returned an unexpected response.";

  if (/limit/i.test(error)) {
    return "The OMDb API request limit has been reached. Please try again later.";
  }

  if (/invalid api key/i.test(error)) {
    return "OMDb rejected the API key. Check VITE_OMDB_API_KEY in your .env.local file.";
  }

  if (error === "Too many results.") {
    return "Too many results. Please refine your search.";
  }

  if (/not found/i.test(error)) {
    return "Movie not found.";
  }

  return error;
};

const MoviesList = ({ searchFor, onMovieSelect }) => {
  const [moviesList, setMoviesList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchAndSetData = async () => {
      try {
        if (searchFor.length >= 2) {
          setIsLoading(true);
          setIsError("");

          if (!API_KEY) {
            setMoviesList([]);
            setIsError(
              "OMDb API key is missing. Add VITE_OMDB_API_KEY to .env.local and restart the dev server.",
            );
            return;
          }

          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${encodeURIComponent(API_KEY)}&s=${encodeURIComponent(searchFor.trim())}`,
            { signal: controller.signal },
          );

          if (!res.ok) {
            throw new Error("Unable to reach the movie service. Please try again.");
          }

          const data = await res.json();

          if (data.Response === "False") {
            setMoviesList([]);
            setIsError(getApiErrorMessage(data));
            return;
          }

          setMoviesList(data.Search ?? []);
        } else {
          setMoviesList([]);
          setIsError("");
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setIsError(
          err instanceof Error
            ? err.message
            : "Unable to load movies. Please try again.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchAndSetData();

    return () => {
      controller.abort();
    };
  }, [searchFor]);

  const handleMovieSelect = async (id) => {
    try {
      setIsLoading(true);
      setIsError("");

      if (!API_KEY) {
        throw new Error(
          "OMDb API key is missing. Add VITE_OMDB_API_KEY to .env.local and restart the dev server.",
        );
      }

      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${encodeURIComponent(API_KEY)}&i=${encodeURIComponent(id)}`,
      );

      if (!res.ok) {
        throw new Error("Unable to reach the movie service. Please try again.");
      }

      const data = await res.json();
      if (data.Response === "False") {
        setIsError(getApiErrorMessage(data));
        return;
      }

      onMovieSelect(data);
    } catch (err) {
      setIsError(
        err instanceof Error
          ? err.message
          : "Unable to load movie details. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading && <p className="loader">Loading...</p>}
      {!isLoading && !isError && moviesList.length > 0 && (
        <ul className="list list-movies">
          {moviesList.map((movie) => {
            return (
              <li key={uuid()} onClick={() => handleMovieSelect(movie.imdbID)}>
                <img src={movie.Poster} alt="Random Image" />
                <h3>{movie.Title}</h3>
                <div>
                  <p>
                    <span>🗓</span>
                    <span>{movie.Year} </span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {isError && <p className="error">{isError}</p>}
    </>
  );
};

export default MoviesList;
