import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function PublicRoute() {
  const { user } = useContext(AppContext);

 return user ? <Navigate to="/Home" replace /> : <Outlet />;
}

export default PublicRoute;
