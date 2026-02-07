import React, { createContext, useReducer, useMemo, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import ConfirmModal from "../components/ConfirmModal";
import { ActionTypes } from "./ActionTypes";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/footer";
import { appReducer, initialState } from "./AppReducer";
import { useContext } from "react";


export const AppContext = createContext();
const DEPT_STORAGE_KEY = "departments_data";



export const AppProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [state, dispatch] = useReducer(appReducer, initialState);
useEffect(() => {
  const existing = JSON.parse(localStorage.getItem(DEPT_STORAGE_KEY));

  if (!Array.isArray(existing)) {
    // Initialize as empty array if nothing in localStorage
    localStorage.setItem(DEPT_STORAGE_KEY, JSON.stringify([]));
  }
}, []);


  // 🔔 Toast side-effect
  useEffect(() => {
    if (!state.toast.message) return;

    if (state.toast.type === "success") {
      toast.success(state.toast.message);
    }

    if (state.toast.type === "error") {
      toast.error(state.toast.message);
    }

    dispatch({ type: ActionTypes.CLEAR_TOAST });
  }, [state.toast]);
const setLoading = (isLoading) => {
  dispatch({ type: ActionTypes.SET_LOADING, payload: isLoading });
};

  // 🔔 Toast helpers
  const showSuccess = (msg) =>
    dispatch({ type: ActionTypes.SHOW_SUCCESS, payload: msg });

  const showError = (msg) =>
    dispatch({ type: ActionTypes.SHOW_ERROR, payload: msg });

  // 🔓 Logout
  const logout = () => {
    dispatch({ type: ActionTypes.LOGOUT });
    showSuccess("Logged out successfully");
    navigate("/");
  };
const confirm = ({ title, description, onConfirm }) => {
  dispatch({
    type: ActionTypes.SHOW_CONFIRM,
    payload: { title, description, onConfirm },
  });
};

  const value = useMemo(
    () => ({
      state,
      loading: state.loading,
         setLoading,
      user: state.user,
      dispatch,
      
      showSuccess,
      showError,
      logout,
      confirm,
    }),
    [state]
  );

  const hideLayout = location.pathname === "/";

  return (
    <AppContext.Provider value={value}>
      {state.loading && <div className="spinner" />}
 {state.confirm.isOpen && <ConfirmModal />}

      <ToastContainer position="top-right" autoClose={3000} />

      <main>
        {!hideLayout && <Header />}
        {!hideLayout && <Sidebar />}

        {children}

        {!hideLayout && <Footer />}
      </main>
    </AppContext.Provider>
  );
};
