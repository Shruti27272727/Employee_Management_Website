import { Routes, Route, BrowserRouter, Navigate, Outlet } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Dashboard from "./pages/dashboard";
import Settings from "./pages/settings";
import Utilities from "./pages/utilities";
import Users from "./pages/Users";
import NotFound from "./pages/NotFoundPage";
import UserView from "./pages/UserViews";
import { ModuleRegistry } from "ag-grid-community";
import { AllCommunityModule } from "ag-grid-community";
import PrivateRoute from "./routes/PrivateRoutes";
import { AppProvider, AppContext } from "./context/AppContext";
import PublicRoute from "./routes/PublicRoutes";
import Department from "./pages/Department";
import DeptView from "./pages/DeptUserView";

ModuleRegistry.registerModules([AllCommunityModule]);
function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        
        <Routes>
           <Route element={<PublicRoute />}>
          {/* PUBLIC */}
          <Route path="/" element={<Login />} /></Route>

          {/* PROTECTED */}
          <Route element={<PrivateRoute />}>
            <Route path="/Home" element={<Home />} />
            <Route path="/Dashboard" element={<Dashboard />} />
            <Route path="/Settings" element={<Settings />} />
            <Route path="/Utilities" element={<Utilities />} />
            <Route path="/Users" element={<Users />} />
            <Route path="/users/:id" element={<UserView />} />
            <Route path="/Department" element={<Department />} />
          <Route path="/department/:id" element={<DeptView />} />
                <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
