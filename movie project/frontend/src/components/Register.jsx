import { useState } from "react"
import API from "../api"
 
function Register() {
 
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
 
  const registerUser = async () => {
 
    try {
 
      const response = await API.post("/register", {
        email,
        password
      })
 
      alert(response.data.message)
 
    } catch (error) {
      alert("Registration failed")
    }
  }
 
  return (
    <div>
      <h2>Register</h2>
 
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
 
      <button onClick={registerUser}>
        Register
      </button>
    </div>
  )
}
 
export default Register
 