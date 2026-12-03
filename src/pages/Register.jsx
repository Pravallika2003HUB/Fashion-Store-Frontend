
import { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (user.password.length < 6) {
        setError("Password must contain at least 6 characters.");
        return;
      }

      const response = await api.get(
        `/users?email=${encodeURIComponent(user.email)}`
      );

      if (response.data.length > 0) {
        setError("This email is already registered.");
        return;
      }

      await api.post("/users", {
  ...user,
  role: "admin"
});

      alert("Registration successful! Please login.");

      navigate("/login");

    } catch (error) {
      console.log(error);
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>Create Your Account</h1>

        <p>
          Join our Fashion Store and discover
          the latest fashion collections.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={user.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={user.password}
            onChange={handleChange}
            minLength={6}
            required
          />

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "REGISTER"}
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?
          {" "}
          <Link to="/login">
            Login Now
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;
