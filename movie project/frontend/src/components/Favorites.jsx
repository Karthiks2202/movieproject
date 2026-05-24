import { useEffect, useState } from "react"
import API from "../api"
 
function Favorites() {
 
  const [favorites, setFavorites] = useState([])
 
  const fetchFavorites = async () => {
 
    const token = localStorage.getItem("token")
 
    try {
 
      const response = await API.get(
        "/favorites",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
 
      setFavorites(response.data)
 
    } catch (error) {
      alert("Error loading favorites")
    }
  }
 
  useEffect(() => {
    fetchFavorites()
  }, [])
 
  return (
 
    <div>
 
      <h2>Favorites</h2>
 
      {
        favorites.map((movie) => (
          <div key={movie.id}>
            <p>{movie.title}</p>
          </div>
        ))
      }
 
    </div>
  )
}
 
export default Favorites
 