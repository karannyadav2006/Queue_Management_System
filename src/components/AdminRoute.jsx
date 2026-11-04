import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const AdminRoute = ({ children }) => {
  const userData = useSelector(
    (state) => state.user.userData
  );

  if (!userData) {
    return <Navigate to="/login" replace />;
  }

  if (userData.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;