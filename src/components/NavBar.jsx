function NavBar({ inputValue, onInputChange, moviesCount = 0 }) {
  return (
    <nav className="nav-bar">
      <div className="logo">
        <span>🍿</span>
        <h1>usePopcorn</h1>
      </div>

      <input
        className="search"
        type="text"
        placeholder="Search movie"
        value={inputValue}
        onChange={onInputChange}
      />

      <p className="num-results">Found {moviesCount} results</p>
    </nav>
  );
}

export default NavBar;
