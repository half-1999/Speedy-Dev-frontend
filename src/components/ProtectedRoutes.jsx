import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useSelector((store) => store.auth);

  console.log(isAuthenticated);
  if (loading) {
    return <div className="text-center py-6">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export const AuthenticatedUser = ({ children }) => {
  const { loading, isAuthenticated } = useSelector((store) => store.auth);

  if (loading) return null; // Wait until user is loaded

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export const AdminRoute = ({ children }) => {
  const { user, isAuthenticated } = useSelector((store) => store.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (user?.role !== "instructor") {
    return <Navigate to="/" />;
  }

  return children;
};
