import "../css/Favourite.css"
import {useMovieContext} from "../context/MovieContext"
import MovieCard from "../components/MovieCard"

const Favourites = () => {
  const {favourites} = useMovieContext();

  if (favourites && favourites.length > 0) {
    return (
      <div className="favourite-container">
        <h2>Your Favorite Movies</h2>
      <div className="movies-grid">
        {favourites.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      </div>
    );
  }

  return (
    <div className="favorite-empty">
      <h2>No Favorite Movies Yet</h2>
      <p>Start adding movies to your favorites and they will appear here</p>
    </div>
  );
}

export default Favourites
