// components/Navbar.jsx
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>AI Tips Gallery</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/tips">View Posts</Link>
        <Link to="/add-tip">Add Post</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </div>
    </nav>
  );
}

export default Navbar;
