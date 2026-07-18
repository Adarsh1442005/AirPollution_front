// ProtectedRoute.jsx
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    // If no user in localStorage, redirect to login
    return <Navigate to="/" replace />;
  }

  // If user exists, render the protected component
  return children;
}

export default ProtectedRoute;
