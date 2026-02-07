import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { ActionTypes } from "../context/ActionTypes";

function ConfirmModal() {
  const { state, dispatch } = useContext(AppContext);
  const { title, description, onConfirm } = state.confirm;

  const handleYes = () => {
    if (onConfirm) onConfirm();     // run action
    dispatch({ type: ActionTypes.HIDE_CONFIRM }); // 🔥 CLOSE modal
  };

  const handleNo = () => {
    dispatch({ type: ActionTypes.HIDE_CONFIRM }); // 🔥 CLOSE modal
  };

  return (
    <div className="modal-overlay1">
      <div className="modal-box1">
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="modal-action1">
          <button className="btn btn-danger" onClick={handleYes}>
            Yes
          </button>
          <button className="btn btn-secondary" onClick={handleNo}>
            No
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
