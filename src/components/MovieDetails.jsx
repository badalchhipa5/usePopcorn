import { useState } from "react";

import RatingComponent from "./RatingComponent";

const MovieDetails = ({
  movie,
  onAddToWatchedMovies,
  onBackClick,
  reviewed,
}) => {
  const [rating, setRating] = useState(0);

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
    </div>
  );
};

export default MovieDetails;
