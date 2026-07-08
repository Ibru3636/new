import { Link } from "react-router-dom";
import "./Landing.css";

export default function LandingPage() {
  return (
    <div className="landing">

      <nav className="navbar">
        <h2>SnippetMaster</h2>

        <div>
          <Link to="/signup">
            <button className="signup-btn">Sign Up</button>
          </Link>
        </div>
      </nav>

      <div className="hero">

        <h1>Save and Organize Your Code Snippets</h1>

        <p>
          A beautiful developer vault to store reusable code.
          Search, organize and reuse snippets instantly.
        </p>

        <Link to="/signup">
          <button className="cta">Get Started Free</button>
        </Link>

      </div>

    </div>
  );
}