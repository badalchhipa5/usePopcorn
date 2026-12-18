import { useState, useEffect } from "react";

import getApiErrorMessage from "../errors/getAPIErrors";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY?.trim();

const useMovie = (query) => {
  const [moviesList, setMoviesList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchAndSetData = async () => {
      try {
        if (query?.length >= 2) {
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
            `https://www.omdbapi.com/?apikey=${encodeURIComponent(API_KEY)}&s=${encodeURIComponent(query.trim())}`,
            { signal: controller.signal },
          );

          if (!res.ok) {
            throw new Error(
              "Unable to reach the movie service. Please try again.",
            );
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
  }, [query]);
  return { moviesList, isLoading, isError };
};

export default useMovie;
