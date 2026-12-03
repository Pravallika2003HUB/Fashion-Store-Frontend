
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Remove logged-in user details
    localStorage.removeItem("user");

    // Redirect to Fashion Store login page
    navigate("/login", { replace: true });

  }, [navigate]);

  return (
    <div className="logout-message">
      <h2>Logging out...</h2>
      <p>Thank you for visiting our Fashion Store!</p>
    </div>
  );
}

export default Logout;
