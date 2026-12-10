const WatchedMoviesSummary = ({ list }) => {
  const average = (key) => {
    const total = list.reduce((acc, item) => {
      let value;
      if (key === "runtime") {
        value = item[key].split(" ")[0];
      } else {
        value = item[key];
      }
      return Number(value) + acc;
    }, 0);

    return total ? total / list.length : 0;
  };

  return (
    <div className="summary">
      <h2>Movies you watched</h2>
      <div>
        <p>#️⃣ {list.length} movies</p>
        <p>⭐️ {average("imdbRating").toFixed(1)}</p>
        <p>🌟 {average("rating").toFixed(1)} </p>
        <p>⏳ {average("runtime")} min</p>
      </div>
    </div>
  );
};

export default WatchedMoviesSummary;
