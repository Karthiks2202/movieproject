function Navbar() {
 
  const token = localStorage.getItem("token")
 
  const logout = () => {
 
    localStorage.removeItem("token")
 
    window.location.reload()
  }
 
  return (
 
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px",
        backgroundColor: "#222",
        color: "white"
      }}
    >
 
      <h2>Movie App</h2>
 
      <div>
 
        {
          token ? (
            <button onClick={logout}>
              Logout
            </button>
          ) : (
            <p>Login Required</p>
          )
        }
 
      </div>
 
    </nav>
  )
}
 
export default Navbar