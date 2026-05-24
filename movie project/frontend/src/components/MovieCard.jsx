import API from "../api"
 
function MovieCard({ movie }) {
 
  const addFavorite = async () => {
 
    const token = localStorage.getItem("token")
 
    try {
 
      await API.post(
        "/favorites",
        {
          movie_id: movie.imdbID,
          title: movie.Title
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
 
      alert("Added to favorites")
 
    } catch (error) {
      alert("Login required")
    }
  }
 
  return (
 
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px"
      }}
    >
 
      <img
        src={movie.Poster}
        width="200"
      />
 
      <h3>{movie.Title}</h3>
 
      <p>{movie.Year}</p>
 
      <button onClick={addFavorite}>
        Add Favorite
      </button>
 
    </div>
  )
}
 
export default MovieCard
 