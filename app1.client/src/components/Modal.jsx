import React from "react";
import "../styles/Global.css";
import { fetchDepartments } from "../services/departmentApi";
import { useEffect, useState } from "react";


export default function UserModal({ state, handlers, config }) {

  const { isOpen, formData, errors, calculatedAge, hobbiesOpen, editMode } =
    state;

  const defaultFormData = {
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
    country: "",
    phoneNumber: "",
    salary: "",
    dateOfBirth: "",
    isActive: true,
    gender: "",
    hobbies: [],
    image: null,
    departmentId: "",
    familyMembers: [{ firstName: "", lastName: "", contact: "", relation: "" }],
  };

  const normalizedFormData = {
    ...defaultFormData,
    ...formData,
    hobbies: formData.hobbies, //normalizeHobbyIds(formData.hobbies),
    familyMembers:
      formData.familyMembers && formData.familyMembers.length
        ? formData.familyMembers
        : [{ firstName: "", lastName: "", contact: "", relation: "" }],
    dateOfBirth: formData.dateOfBirth
      ? new Date(formData.dateOfBirth).toISOString().split("T")[0]
      : "",
    displayHobbies: Array.isArray(formData.hobbies)
      ? formData.hobbies.map((h) => h.hobbyName)?.join(", ")
      : "",
  };

  console.log(normalizedFormData);

  // Merge with formData safely
  const mergedFormData = { ...defaultFormData, ...formData };

  // Ensure familyMembers exists
  if (
    !mergedFormData.familyMembers ||
    mergedFormData.familyMembers.length === 0
  ) {
    mergedFormData.familyMembers = [
      { firstName: "", lastName: "", contact: "", relation: "" },
    ];
  }

  // Convert DOB to yyyy-mm-dd string (works for <input type="date">)
  mergedFormData.dateOfBirth = mergedFormData.dateOfBirth
    ? new Date(mergedFormData.dateOfBirth).toISOString().split("T")[0]
    : "";

  const {
    onClose,
    onSave,
    handleChange,
    toggleHobby,
    setHobbiesOpen,
    addFamilyMember,
    removeFamilyMember,
    handleFamilyChange,
    handleImageUpload,
    removeImage,
  } = handlers;

  const { HOBBIES_LIST, COUNTRY_CODES, modalBodyRef, apiBaseUrl } = config;

  const familyMembers = formData.familyMembers?.length
    ? formData.familyMembers
    : [{ firstName: "", lastName: "", contact: "", relation: "" }];

  if (!isOpen) return null;
  const getMaxDOB = () => {
    const today = new Date();
    today.setFullYear(today.getFullYear() - 18);
    return today.toISOString().split("T")[0]; // yyyy-mm-dd
  };

  const updateCheckedHobbies = () => {
 
    if (!Array.isArray(HOBBIES_LIST)) return [];

    const selectedHobbyIds = Array.isArray(formData.hobbies)
      ? formData.hobbies.map((h) => h.hobbyId)
      : [];

    const updatedHobbies = HOBBIES_LIST.map((hobby) => ({
      ...hobby,
      isChecked: selectedHobbyIds.includes(hobby.hobbyId),
    }));

    return updatedHobbies;
  };

  const [departments, setDepartments] = useState([]);
   const [hobbyList, setHobbyList] = useState([]);
useEffect(() => {
  debugger
  const data = updateCheckedHobbies();
  setHobbyList(data);
}, [hobbiesOpen,]);


  useEffect(() => {
    if (!isOpen) return;

    const loadDepartments = async () => {
      try {
        const data = await fetchDepartments();
        setDepartments(data); // ✅ THIS WAS MISSING
      } catch (err) {
        console.error("Failed to load departments", err);
      }
    };

    loadDepartments();
  }, [isOpen]);

  return (
    <div className="modal-overlay">
      <div className="modal container" style={{ marginLeft: "250px" }}>
        <div className="modal-header">
          <h2>{editMode ? "Edit User" : "Add User"}</h2>

          <button className="modal-close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body" ref={modalBodyRef}>
          <div className="row mt-2">
            <div className="col-4">
              {/* First Name */}

              <div className="form-field">
                <div className="field-label">
                  First Name<span className="star">*</span>
                </div>
                <input
                  name="firstName"
                  placeholder="First Name"
                  value={mergedFormData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? "input-error" : ""}
                />

                {errors.firstName && (
                  <div className="error-text">{errors.firstName}</div>
                )}
              </div>
            </div>
            {/* Last Name */}
            <div className="col-4">
              <div className="form-field">
                <div className="field-label">
                  Last Name<span className="star">*</span>
                </div>
                <input
                  name="lastName"
                  placeholder="Last Name"
                  value={mergedFormData.lastName}
                  onChange={handleChange}
                  className={errors.lastName ? "input-error" : ""}
                />

                {errors.lastName && (
                  <div className="error-text">{errors.lastName}</div>
                )}
              </div>
            </div>

            {/* User Name */}
            <div className="col-4">
              <div className="form-field">
                <div className="field-label">
                  User Name<span className="star">*</span>
                </div>
                <input
                  name="userName"
                  placeholder="User Name"
                  value={formData.userName}
                  onChange={handleChange}
                  className={errors.userName ? "input-error" : ""}
                />

                {errors.userName && (
                  <div className="error-text">{errors.userName}</div>
                )}
              </div>
            </div>
          </div>

          <div className="row mt-3">
            {/* Email */}
            <div className="col-6">
              <div className="form-field">
                <div className="field-label">
                  Email<span className="star">*</span>
                </div>
                <input
                  name="email"
                  placeholder=" Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? "input-error" : ""}
                />

                {errors.email && (
                  <div className="error-text">{errors.email}</div>
                )}
              </div>
            </div>

            {/* Password */}
            <div className="col-6">
              <div className="form-field">
                <div className="field-label">
                  Password<span className="star">*</span>
                </div>

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  maxLength={25}
                  className={errors.password ? "input-error" : ""}
                />
                {errors.password && (
                  <div className="error-text">{errors.password}</div>
                )}
              </div>
            </div>
          </div>

          <div className="row mt-4">
            {/* Country */}
            <div className="col-6">
              <div className="form-field">
                <div className="field-label">Country</div>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                >
                  <option value="">Select Country</option>
                  {Object.keys(COUNTRY_CODES).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {/* Phone */}
            <div className="col-6">
              <div className="form-field">
                <div className="field-label">Phone Number</div>
                <div className="phone-input">
                  <input
                    className="country-code"
                    readOnly
                    value={COUNTRY_CODES[formData.country] || ""}
                  />
                  <input
                    name="phoneNumber"
                    placeholder="Phone Number"
                    value={(formData.phoneNumber || "").replace(
                      COUNTRY_CODES[formData.country] || "",
                      "",
                    )}
                    onChange={(e) =>
                      handleChange({
                        target: {
                          name: "phoneNumber",
                          value:
                            (COUNTRY_CODES[formData.country] || "") +
                            e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-2">
            {/* Hobbies */}{" "}
            <div className="col-6">
              <div className="form-field">
                <div className="field-label">Hobbies</div>
                <div className="hobby-dropdown">
                  <div
                    className="hobby-selected"
                    onClick={() => setHobbiesOpen(!hobbiesOpen)}
                  >
                    {normalizedFormData?.displayHobbies != ""
                      ? normalizedFormData.displayHobbies
                      : "Select hobbies"}
                  </div>

                {HOBBIES_LIST.map((hobby) => {
  // Compute if this hobby is selected based on formData
  const isChecked = Array.isArray(formData.hobbies)
    ? formData.hobbies.some((h) => h.hobbyId === hobby.hobbyId || h === hobby.hobbyId)
    : false;

  return (
    <label key={hobby.hobbyId} className="hobby-option">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={() => {
          let updatedHobbies = Array.isArray(formData.hobbies)
            ? [...formData.hobbies]
            : [];

          if (isChecked) {
            // Unselect: remove hobby
            updatedHobbies = updatedHobbies.filter(
              (h) => (h.hobbyId ?? h) !== hobby.hobbyId
            );
          } else {
            // Select: add hobby object
            updatedHobbies.push(hobby);
          }

          // Update formData
          handleChange({
            target: { name: "hobbies", value: updatedHobbies },
          });
        }}
      />
      {hobby.hobbyName}
    </label>
  );
})}

                </div>
              </div>
            </div>
            {/* Salary */}
            <div className="col-6">
              <div className="form-field">
                <div className="field-label">
                  Salary (USD)<span className="star">*</span>
                </div>

                <div className="salary-input-wrapper">
                  <span className="salary-prefix">$</span>
                  <input
                    type="number"
                    name="salary"
                    placeholder="0.00"
                    value={formData.salary || ""}
                    onChange={handleChange}
                    className={errors.salary ? "input-error" : ""}
                    onKeyDown={(e) => {
                      if (["e", "E", "+", "-"].includes(e.key)) {
                        e.preventDefault();
                      }
                    }}
                  />
                  {errors.salary && (
                    <div className="error-text">{errors.salary}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-4">
            {/* DOB */}
            <div className="col-6">
              <div className="form-field">
                <div className="field-label">
                  Date of Birth<span className="star">*</span>
                </div>

                <input
                  type="date"
                  name="dateOfBirth"
                  value={mergedFormData.dateOfBirth}
                  onChange={handleChange}
                  max={getMaxDOB()}
                  className={errors.dateOfBirth ? "input-error" : ""}
                />
                {errors.dateOfBirth && (
                  <div className="error-text">{errors.dateOfBirth}</div>
                )}
                {calculatedAge !== null && (
                  <div className="age-text">Age: {calculatedAge}</div>
                )}
              </div>
            </div>
          </div>
          <div className="row mt-4">
            {/* Status */}
            <div className="col-6">
              <div className="form-field">
                <div className="field-label">Status</div>
                <div className="status-toggle">
                  <label className="status-option">
                    <input
                      type="checkbox"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={(e) =>
                        handleChange({
                          target: { name: "isActive", value: e.target.checked },
                        })
                      }
                    />
                    Status
                  </label>
                </div>
                <div className="row mt-2">
                  <div className="col-6">
                    <div className="form-field">
                      <div className="field-label">
                        Gender<span className="star">*</span>
                      </div>

                      <div
                        className={`gender-radio-group ${
                          errors.gender ? "input-error" : ""
                        }`}
                      >
                        <label className="gender-option">
                          <input
                            type="radio"
                            name="gender"
                            value="Male"
                            checked={formData.gender === "Male"}
                            onChange={handleChange}
                          />
                          Male
                        </label>

                        <label className="gender-option">
                          <input
                            type="radio"
                            name="gender"
                            value="Female"
                            checked={formData.gender === "Female"}
                            onChange={handleChange}
                          />
                          Female
                        </label>
                      </div>

                      {errors.gender && (
                        <div className="error-text">{errors.gender}</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Profile Image Upload */}
                <div className="row mt-2">
                  <div className="col-6">
                    <div className="form-field">
                      <div className="field-label">Profile Image</div>

                      <div className="image-upload-wrapper">
                        {formData.image ? (
                          <div className="image-preview-box">
                            <img src={formData.image} alt="Profile Preview" />

                            <div className="image-actions">
                              <button
                                type="button"
                                className="image-view-btn"
                                disabled={!formData.image}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();

                                  if (!formData.image) return;

                                  const win = window.open("", "_blank");

                                  win.document.write(`
      <html>
        <head>
          <title>Image Preview</title>
        </head>
        <body style="
          margin:0;
          display:flex;
          justify-content:center;
          align-items:center;
          background:#000;
        ">
          <img 
            src="${formData.image}" 
            style="max-width:100%; max-height:100%;" 
          />
        </body>
      </html>
    `);

                                  win.document.close();
                                }}
                              >
                                View
                              </button>

                              <button
                                type="button"
                                className="image-delete-btn"
                                onClick={removeImage}
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        ) : (
                          <label
                            className="image-upload-box"
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                              e.preventDefault();
                              const file = e.dataTransfer.files[0];
                              if (file) handleImageUpload(file);
                            }}
                          >
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/jpg"
                              hidden
                              onChange={(e) => {
                                if (e.target.files[0]) {
                                  handleImageUpload(e.target.files[0]);
                                }
                              }}
                            />

                            <span>Click or Drag & Drop Image</span>
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Department */}

            <div className="col-6">
              <div className="form-field">
                <div className="field-label">
                  Department<span className="star">*</span>
                </div>

                <select
                  name="departmentId"
                  value={formData.departmentId || ""}
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>

                  {departments
                    .filter((dept) => editMode || dept.isActive) // ✅ Only active in Add, all in Edit
                    .map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.department}{" "}
                        {!dept.isActive && editMode ? "(Inactive)" : ""}
                      </option>
                    ))}
                </select>

                {errors.departmentId && (
                  <span className="input-error">{errors.departmentId}</span>
                )}
              </div>
            </div>
          </div>
          <div className="row mt-2">
            <h3>Family Members</h3>
            {formData.familyMembers.length < 5 && (
              <button
                type="button"
                className="add-family-btn"
                onClick={addFamilyMember}
              >
                + Add Family Member
              </button>
            )}

            <div className="family-header">
              <div className="family-cell">
                First Name<span className="star">*</span>
              </div>
              <div className="family-cell">
                Last Name<span className="star">*</span>
              </div>
              <div className="family-cell">
                Contact<span className="star">*</span>
              </div>
              <div className="family-cell">
                Relation<span className="star">*</span>
              </div>
            </div>

            {formData.familyMembers.map((member, index) => (
              <div key={index} className="family-row">
                <div className="family-field">
                  <input
                    placeholder="First Name"
                    value={member.firstName}
                    maxLength={25}
                    className={
                      errors[`family_firstName_${index}`] ? "input-error" : ""
                    }
                    onChange={(e) =>
                      handleFamilyChange(index, "firstName", e.target.value)
                    }
                  />
                  {errors[`family_firstName_${index}`] && (
                    <div className="error-text">
                      {errors[`family_firstName_${index}`]}
                    </div>
                  )}
                </div>

                <div className="family-field">
                  <input
                    placeholder="Last Name"
                    value={member.lastName}
                    maxLength={25}
                    className={
                      errors[`family_lastName_${index}`] ? "input-error" : ""
                    }
                    onChange={(e) =>
                      handleFamilyChange(index, "lastName", e.target.value)
                    }
                  />
                  {errors[`family_lastName_${index}`] && (
                    <div className="error-text">
                      {errors[`family_lastName_${index}`]}
                    </div>
                  )}
                </div>

                <div className="family-field">
                  <input
                    placeholder="Contact"
                    value={member.contact}
                    maxLength={25}
                    className={
                      errors[`family_contact_${index}`] ? "input-error" : ""
                    }
                    onChange={(e) =>
                      handleFamilyChange(index, "contact", e.target.value)
                    }
                  />
                  {errors[`family_contact_${index}`] && (
                    <div className="error-text">
                      {errors[`family_contact_${index}`]}
                    </div>
                  )}
                </div>

                <div className="family-field">
                  <input
                    placeholder="Relation"
                    value={member.relation}
                    maxLength={25}
                    className={
                      errors[`family_relation_${index}`] ? "input-error" : ""
                    }
                    onChange={(e) =>
                      handleFamilyChange(index, "relation", e.target.value)
                    }
                  />
                  {errors[`family_relation_${index}`] && (
                    <div className="error-text">
                      {errors[`family_relation_${index}`]}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => removeFamilyMember(index)}
                  disabled={formData.familyMembers.length === 1}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <button className="save" onClick={onSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
