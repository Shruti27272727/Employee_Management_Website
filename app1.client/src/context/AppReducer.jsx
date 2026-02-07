// src/context/appReducer.js
import { ActionTypes } from "./ActionTypes";

export const initialState = {
  loading: false,
  user: JSON.parse(localStorage.getItem("user")) || null,

  toast: {
    type: null,
    message: null,
  },

  confirm: {
    isOpen: false,
    title: "",
    description: "",
    onConfirm: null,
  },
};

export function appReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SHOW_LOADER:
      return { ...state, loading: true };

    case ActionTypes.HIDE_LOADER:
      return { ...state, loading: false };

    case ActionTypes.LOGIN:
      localStorage.setItem("user", JSON.stringify(action.payload));
      return { ...state, user: action.payload };

    case ActionTypes.LOGOUT:
      localStorage.removeItem("user");
      return { ...state, user: null };

    case ActionTypes.SHOW_SUCCESS:
      return {
        ...state,
        toast: { type: "success", message: action.payload },
      };

    case ActionTypes.SHOW_ERROR:
      return {
        ...state,
        toast: { type: "error", message: action.payload },
      };

    case ActionTypes.CLEAR_TOAST:
      return {
        ...state,
        toast: { type: null, message: null },
      };

    case ActionTypes.SHOW_CONFIRM:
      return {
        ...state,
        confirm: { ...action.payload, isOpen: true },
      };

    case ActionTypes.HIDE_CONFIRM:
      return {
        ...state,
        confirm: {
          isOpen: false,
          title: "",
          description: "",
          onConfirm: null,
        },
      };

    default:
      return state;
  }
}
