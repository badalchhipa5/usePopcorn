import { v4 as uuid } from "uuid";
import useMovie from "../hooks/useMovie";

const MoviesList = ({ searchQuery, onMovieSelect }) => {
  const { moviesList, isLoading, isError } = useMovie(searchQuery);

  return (
    <>
      {isLoading && <p className="loader">Loading...</p>}
      {!isLoading && !isError && moviesList.length > 0 && (
        <ul className="list list-movies">
          {moviesList.map((movie) => {
            return (
              <li key={uuid()} onClick={() => onMovieSelect(movie.imdbID)}>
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
