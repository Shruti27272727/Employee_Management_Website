import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function PrivateRoute() {
  const { user } = useContext(AppContext);

  return user ? <Outlet /> : <Navigate to="/" replace />;
}

export default PrivateRoute;
