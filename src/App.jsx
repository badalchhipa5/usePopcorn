import { useEffect, useState } from "react";
import "./App.css";

import NavaBar from "./components/NavBar";
import Box from "./components/Box";
import MoviesList from "./components/moviesList";
import MovieDetails from "./components/MovieDetails";
import WatchedMoviesSummary from "./components/WatchedMoviesSummary";
import WatchedMovies from "./components/WatchedMovies";

const initialList = JSON.parse(localStorage.getItem("watchList")) || [];

function App() {
  const [query, setQuery] = useState("");
  const [selectedMovieID, setSelectedMovieID] = useState(null);
  const [watchedMovies, setWatchedMovies] = useState(initialList);

  useEffect(() => {
    document.addEventListener("keydown", (e) => {
      if (selectedMovieID && e.key === "Escape") setSelectedMovieID(null);
      if (query && e.key === "Enter") {
        setQuery("");
        document.getElementsByTagName("input").focus;
      }
    });
  }, [selectedMovieID, query]);

  const handleMovieSelect = function (imdbID) {
    setSelectedMovieID((movieID) => (imdbID === movieID ? null : imdbID));
  };

  const handleRating = (movieToAdd) => {
    setWatchedMovies((list) => {
      const newList = [...list, movieToAdd];

      localStorage.setItem("watchList", JSON.stringify(newList));
      return newList;
    });

    setSelectedMovieID(null);
  };

  return (
    <main>
      <NavaBar
        inputValue={query}
        onInputChange={(e) => setQuery(e.target.value)}
        moviesCount={0}
      />
      <section id="main" className="main-view">
        <Box>
          <MoviesList searchQuery={query} onMovieSelect={handleMovieSelect} />
        </Box>

        <Box>
          {selectedMovieID ? (
            <>
              <MovieDetails
                key={selectedMovieID}
                id={selectedMovieID}
                onAddToWatchedMovies={handleRating}
                onBackClick={() => setSelectedMovieID(null)}
                reviewed={
                  (selectedMovieID &&
                    watchedMovies?.find(
                      (movie) => movie.imdbID === selectedMovieID,
                    )) ||
                  0
                }
              />
            </>
          ) : (
            <>
              <WatchedMoviesSummary list={watchedMovies} />
              <WatchedMovies
                movies={watchedMovies}
                removeWatchedMovie={setWatchedMovies}
              />
            </>
          )}
        </Box>
      </section>
    </main>
  );
}

export default App;
