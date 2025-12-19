import { Navigate } from "react-router-dom";
import { auth } from "../services/firebase";

const ProtectedRoute = ({ children }) => {
  if (!auth.currentUser) {
    return <Navigate to="/admin" />; // giriş sayfasına yönlendir
  }
  return children;
};

export default ProtectedRoute;
