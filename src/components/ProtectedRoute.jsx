
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const currentUser = localStorage.getItem("currentUser");
  return currentUser ? children : <Navigate to="/login" replace />;
}