const WatchedMovies = ({ movies, removeWatchedMovie }) => {
  const handleRemoveWatches = (id) => {
    const newList = movies.filter((movie) => movie.imdbID !== id);
    console.log("New List: ", newList);
    localStorage.setItem("watchList", JSON.stringify(newList));
    removeWatchedMovie(newList);
  };

  return (
    <ul className="list list-movies">
      {movies.map((movie) => {
        return (
          <li key={movie.imdbID}>
            <img src={movie.poster} alt="Random Image" />
            <h3>{movie.title}</h3>
            <div>
              <p>
                <span>⭐</span>
                <span>{movie.imdbRating} </span>
              </p>
              <p>
                <span>🌟</span>
                <span>{movie.rating} </span>
              </p>
              <p>
                <span>⌛</span>
                <span>{movie.runtime} </span>
              </p>
              <button
                onClick={() => handleRemoveWatches(movie.imdbID)}
                className="btn-delete"
              >
                X
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default WatchedMovies;
