import { useState } from "react"
import API from "../api"
 
function Login() {
 
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
 
  const loginUser = async () => {
 
    try {
 
      const response = await API.post("/login", {
        email,
        password
      })
 
      localStorage.setItem(
        "token",
        response.data.access_token
      )
 
      alert("Login successful")
 
    } catch (error) {
 
      alert("Invalid credentials")
    }
  }
 
  return (
 
    <div>
 
      <h2>Login</h2>
 
      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
 
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
 
      <button onClick={loginUser}>
        Login
      </button>
 
    </div>
  )
}
 
export default Login
 