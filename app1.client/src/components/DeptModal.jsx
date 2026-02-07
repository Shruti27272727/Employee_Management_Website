import React from "react";
import "../styles/Global1.css";
export default function DeptModal({ state, handlers }) {
  const { isOpen, deptData, errors, editMode } = state;
  const { onClose, handleChange, onSave } = handlers;

  if (!isOpen) return null;

  return (
    <div className="dept-modal-overlay">
      <div className="dept-modal">
        <div className="dept-modal-header">
          <h2>{editMode ? "Edit Dept" : "Add Dept"}</h2>
          <button className="dept-modal-close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="form1-field">
          <div className="field1-label">
            Department Name <span className="start1">*</span>
          </div>
          <input
            name="DeptName"
            placeholder="Department Name"
            value={deptData.DeptName}
            onChange={handleChange}
            className={errors.DeptName ? "input-error" : ""}
          />
          {errors.DeptName && (
            <div className="error-text1">{errors.DeptName}</div>
          )}
        </div>

        <div className="form1-field">
          <div className="field1-label">
            Department Code <span className="start1">*</span>
          </div>
          <input
            name="DeptCode"
            placeholder="Department Code"
            value={deptData.DeptCode}
            onChange={handleChange}
            className={`
    ${errors.DeptCode ? "input-error" : ""}
    ${editMode ? "readonly-input" : ""}
  `}
          />

          {errors.DeptCode && (
            <div className="error-text1">{errors.DeptCode}</div>
          )}
        </div>

        <div className="form1-field">
          <div className="field1-label">
            Description<span className="start1">*</span>
          </div>
          <textarea
            name="Description"
            placeholder="Enter description"
            value={deptData.Description}
            onChange={handleChange}
            className={errors.Description ? "input-error" : ""}
            maxLength={250}
          />
          {errors.Description && (
            <div className="error-text">{errors.Description}</div>
          )}
        </div>

     <div className="form1-field">
  <div className="field1-label">Created on</div>
  <input
    type="date"
    value={
      deptData.createDate
        ? new Date(deptData.createDate).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0]
    }
    readOnly
  />
</div>


        <div className="modal-actions">
          <button
  type="button"
  className="save"
  onClick={() => {
    console.log("✅ Save button clicked");
    onSave();
  }}
>
  Save
</button>

        </div>
      </div>
    </div>
  );
}
