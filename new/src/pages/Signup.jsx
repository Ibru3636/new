import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

export default function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); // navigation hook

  const handleSignup = (e) => {
    e.preventDefault();

    // simulate saving user
    const user = { email, password };

    localStorage.setItem("user", JSON.stringify(user));

    // redirect to dashboard
    navigate("/app");
  };

  return (
    <div className="signup-page">

      <form className="signup-box" onSubmit={handleSignup}>

        <h2>Create Account</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Sign Up</button>

      </form>

    </div>
  );
}