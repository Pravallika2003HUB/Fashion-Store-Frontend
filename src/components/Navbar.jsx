
import { Link } from "react-router-dom";

function Navbar() {
  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch (error) {
    console.error("Invalid user data:", error);
    localStorage.removeItem("user");
  }

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">FASHION STORE</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/men">Men</Link>

        <Link to="/women">Women</Link>

        <Link to="/accessories">Accessories</Link>

        <Link to="/wishlist">Wishlist</Link>

        {!user && (
          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>
        )}

        {user && (
          <>
            <Link to="/cart">Cart</Link>
            <Link to="/logout">Logout</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
