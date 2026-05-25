import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  // Checks if a token exists in the user's browser storage
  const isAuthenticated = !!localStorage.getItem("authToken");
  
  // If authenticated, render the page. If not, bounce them back to the home route "/"
  return isAuthenticated ? children : <Navigate to="/" replace />;
}

export default ProtectedRoute;