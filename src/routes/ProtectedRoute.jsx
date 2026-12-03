
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, adminOnly = false }) {

  let user = null;

  try {
    user = JSON.parse(
      localStorage.getItem("user") || "null"
    );
  } catch (error) {
    console.error("Invalid user data:", error);
    localStorage.removeItem("user");
  }

  // Check login status
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check admin permission
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
