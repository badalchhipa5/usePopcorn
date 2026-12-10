import { useState } from "react";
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
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [watchedMovies, setWatchedMovies] = useState(initialList);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleRating = (movieToAdd) => {
    setWatchedMovies((list) => {
      const newList = [...list, movieToAdd];

      localStorage.setItem("watchList", JSON.stringify(newList));
      return newList;
    });

    setSelectedMovie(null);
  };

  return (
    <main>
      <NavaBar
        inputValue={query}
        onInputChange={handleInputChange}
        moviesCount={0}
      />
      <section id="main" className="main-view">
        <Box>
          <MoviesList
            searchFor={query}
            onMovieSelect={(movieDetails) => setSelectedMovie(movieDetails)}
          />
        </Box>

        <Box>
          {selectedMovie ? (
            <>
              <MovieDetails
                key={selectedMovie.imdbID}
                movie={selectedMovie}
                onAddToWatchedMovies={handleRating}
                onBackClick={() => setSelectedMovie(null)}
                reviewed={
                  (selectedMovie &&
                    watchedMovies?.find(
                      (movie) => movie.imdbID === selectedMovie.imdbID,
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
