import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const StaffRoute = ({ children }) => {
  const userData = useSelector(
    (state) => state.user.userData
  );

  if (!userData) {
    return <Navigate to="/login" replace />;
  }

  if (userData.role !== "staff") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default StaffRoute;