import {
  fetchUsers,
  createUser,
  fetchUserById,
  deleteUser,
} from "../services/userApi";
import request from "../components/WrapperUsers";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { fetchDepartments } from "../services/departmentApi";
import { fetchHobbies } from "../services/userApi";

// import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

import UserModal from "../components/Modal";
import "../styles/global.css";

const emptyFamilyMember = {
  firstName: "",
  lastName: "",
  contact: "",
  relation: "",
};
const formatForInputDate = (dob) => {
  if (!dob) return "";
  const d = new Date(dob);
  const month = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  const year = d.getFullYear();
  return `${year}-${month}-${day}`;
};
const COUNTRY_CODES = {
  India: "+91",
  USA: "+1",
  UK: "+44",
  Australia: "+61",
};

const formatDateTime = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";

  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export default function Users() {
  const { confirm, loading, setLoading, showSuccess } = useContext(AppContext);
  const navigate = useNavigate();
  const gridApiRef = useRef(null);
  const modalBodyRef = useRef(null);
  const onGridReady = (params) => {
    gridApiRef.current = params.api;
  };

  const [originalRowData, setOriginalRowData] = useState([]);

  const [rowData, setRowData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [calculatedAge, setCalculatedAge] = useState(null);
  const [hobbiesOpen, setHobbiesOpen] = useState(false);
  const [quickFilterText, setQuickFilterText] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [editMode, setEditMode] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [hobbies, setHobbies] = useState([]);
  const [hobbyList, setHobbyList] = useState([]);
const [currentPageRowCount, setCurrentPageRowCount] = useState(0);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
    salary: "",
    country: "India", // ✅ default
    phoneNumber: COUNTRY_CODES["India"],
    departmentId: "",

    isActive: true,
    gender: "",
    hobbies: [],
    image: "",
    dateOfBirth: "",

    createdDate: new Date().toISOString(),
    familyMembers: [{ ...emptyFamilyMember }],
    modalBodyRef,
  });

  /* =======================
     LOAD / SAVE STORAGE
  ======================= */
  useEffect(() => {
    const loadMeta = async () => {
      setLoading(true);
      const [depts, hobbiesData] = await Promise.all([
        fetchDepartments(),
        fetchHobbies(),
      ]);
      setRowCount(data.length);
      setDepartments(depts);
      setHobbies(hobbiesData);
      setLoading(false);
    };

    loadMeta();
  }, []);

  const onPaginationChanged = () => {
  if (!gridApiRef.current) return;

  // number of rows on the current page
  const rowCount = gridApiRef.current.paginationGetPageSize(); // rows per page
  const currentPage = gridApiRef.current.paginationGetCurrentPage();
  const totalRows = gridApiRef.current.paginationGetRowCount();

  // calculate the rows on this page
  const startIndex = currentPage * rowCount;
  const endIndex = Math.min(startIndex + rowCount, totalRows);

  setCurrentPageRowCount(endIndex - startIndex);
};

  const loadUsers = async () => {
    try {
      setLoading(true);

      const depts = await fetchDepartments();
      setDepartments(depts);

      const usersData = await fetchUsers();

      // Map backend DTOs to frontend format
      const normalized = usersData.map((u) => {
        const dept = depts.find((d) => d.id === u.departmentId);

        return {
          ...u,
          status: u.isActive ? "ACTIVE" : "INACTIVE",
          country: u.country || "India",
          phoneNumber: u.phoneNumber || "+91",
          hobbies: typeof u.hobbies === "string" ? u.hobbies.split(",") : [],

          familyMembers:
            Array.isArray(u.familyMembers) && u.familyMembers.length > 0
              ? u.familyMembers.map((f) => ({
                  firstName: f.firstName ?? f.FirstName ?? "",
                  lastName: f.lastName ?? f.LastName ?? "",
                  contact: f.contact ?? f.Contact ?? "",
                  relation: f.relation ?? f.Relation ?? "",
                }))
              : [{ firstName: "", lastName: "", contact: "", relation: "" }],
          departmentDisplay: dept ? dept.department : "",
          createdDateDisplay: formatDateTime(u.createdDate),
          image: u.image || "", // ✅ include image
          salary: u.salary != null ? u.salary.toString() : "",
        };
      });

      setOriginalRowData(normalized);
      setRowData(normalized);
    } catch (err) {
      console.error("Error loading users:", err);
    } finally {
      setLoading(false);
    }
  };

  const isFirstLoad = useRef(true);
  // Top-level in your component, outside of any function
  useEffect(() => {
    console.log(
      "AG Grid rowData:",
      rowData.map((u) => ({
        id: u.id,
        name: `${u.firstName} ${u.lastName}`,
        departmentId: u.departmentId,
        departmentDisplay: u.departmentDisplay,
      })),
    );
  }, [rowData]);

  // LOAD

  useEffect(() => {
    const loadDepartmentsAndUsers = async () => {
      try {
        setLoading(true);

        // ✅ Fetch departments from backend
        const depts = await fetchDepartments();
        setDepartments(depts);

        // ✅ Fetch users from backend
        const usersData = await fetchUsers();

        // ✅ Map department name to users
        const normalized = usersData.map((u) => {
          const dept = depts.find((d) => d.id == u.departmentId);

          return {
            ...u,
            status: u.isActive ? "ACTIVE" : "INACTIVE",
            country: u.country || "India",
            phoneNumber: u.phoneNumber || "+91",
            hobbies: Array.isArray(u.hobbies) ? u.hobbies : [],
            familyMembers:
              Array.isArray(u.familyMembers) && u.familyMembers.length > 0
                ? u.familyMembers.map((f) => ({
                    firstName: f.firstName ?? f.FirstName ?? "",
                    lastName: f.lastName ?? f.LastName ?? "",
                    contact: f.contact ?? f.Contact ?? "",
                    relation: f.relation ?? f.Relation ?? "",
                  }))
                : [{ ...emptyFamilyMember }],
            departmentDisplay: dept ? dept.department : "", // <- now populated
            createdDateDisplay: formatDateTime(u.createdDate),
          };
        });

        setOriginalRowData(normalized);
        setRowData(normalized);
      } catch (err) {
        console.error("Error loading users or departments:", err);
      } finally {
        setLoading(false);
      }
    };

    loadDepartmentsAndUsers();
  }, []);

  /* =======================
     GRID CONFIG
  ======================= */
  const columnDefs = useMemo(
    () => [
      {
        headerName: "Full Name",
        valueGetter: (params) => {
          const first = params.data.firstName || "";
          const last = params.data.lastName || "";
          return `${first} ${last}`.trim(); // combine safely
        },
        sortable: true,

        tooltipValueGetter: (params) => {
          const first = params.data.firstName || "";
          const last = params.data.lastName || "";
          return `${first} ${last}`.trim();
        },
      },

      {
        headerName: "UserName",
        field: "userName",

        tooltipField: "userName",
      },
      {
        headerName: "Email",
        field: "email",

        tooltipField: "email",
      },
      {
        headerName: "Country",
        field: "country",

        tooltipField: "country",
      },

      {
        headerName: "Phone",
        field: "phoneNumber",
        tooltipField: "phoneNumber",
      },

      {
        headerName: "Status",
        field: "status",

        tooltipField: "status", // ✅ REQUIRED
      },
      {
        headerName: "Gender",
        field: "gender",

        tooltipField: "gender", // ✅ REQUIRED
      },

      {
        headerName: "Department",
        field: "departmentDisplay",
        tooltipField: "departmentDisplay",
      },

      {
        headerName: "Created On",
        field: "createdDateDisplay", // now uses formatted string
        tooltipField: "createdDateDisplay",
      },
      {
        headerName: "Actions",
        field: "actions",
        colId: "actions",
        width: 120,
        cellRenderer: (params) => {
          return (
            <div style={{ display: "flex", gap: "10px" }}>
              {/* View button */}
              <span
                style={{ cursor: "pointer" }}
                title="View"
                onClick={(e) => {
                  e.stopPropagation(); // prevent row click
                  navigate(`/users/${params.data.id}`); // navigate to UserView page
                }}
              >
                👁
              </span>

              {/* Delete button */}
              <span
                style={{ cursor: "pointer", color: "red" }}
                title="Delete"
                onClick={(e) => {
                  e.stopPropagation();
                  confirm({
                    title: "Delete User",
                    description: "Are you sure you want to delete this user?",
                    onConfirm: () => handleDeleteUser(params.data),
                  });
                }}
              >
                🗑
              </span>
            </div>
          );
        },
      },
    ],
    [],
  );
  const handleEditUser = async (userId) => {
    try {
      setLoading(true);
      const response = await request.get(`/Users/GetUser/${userId}`);
      const fullUser = await fetchUserById(userId);

      if (!fullUser) return;

      setSelectedUser(fullUser);
      setEditMode(true);

      setFormData({
        firstName: fullUser.firstName || "",
        lastName: fullUser.lastName || "",
        userName: fullUser.userName || "",
        email: fullUser.email || "",
        password: "",
        salary: fullUser.salary != null ? fullUser.salary.toString() : "",
        country: fullUser.country || "India",
        phoneNumber:
          fullUser.phoneNumber || COUNTRY_CODES[fullUser.country || "India"],
        departmentId: fullUser.departmentId || "",
        isActive: fullUser.isActive ?? true,
        gender: fullUser.gender || "",
        dateOfBirth: fullUser.dateOfBirth || "",
        image: fullUser.image || "",
        hobbies: Array.isArray(fullUser.hobbies) ? fullUser.hobbies : [],
        familyMembers: fullUser.familyMembers?.length
          ? fullUser.familyMembers.map((f) => ({
              firstName: f.firstName,
              lastName: f.lastName,
              contact: f.contact,
              relation: f.relation,
            }))
          : [{ ...emptyFamilyMember }],
      });

      setErrors({});
      setCalculatedAge(
        fullUser.dateOfBirth ? calculateAge(fullUser.dateOfBirth) : null,
      );
      setHobbiesOpen(false);
      setIsModalOpen(true);
    } catch (err) {
      console.error("Error fetching user details:", err);
    } finally {
      setLoading(false);
    }
  };

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      resizable: true,
      flex: 1,
      getQuickFilterText: (params) =>
        params.value ? params.value.toString().toLowerCase() : "",
    }),
    [],
  );

  /* =======================
     HELPERS
  ======================= */
  const calculateAge = (dob) => {
    const d = new Date(dob);
    const t = new Date();
    let age = t.getFullYear() - d.getFullYear();
    if (
      t.getMonth() < d.getMonth() ||
      (t.getMonth() === d.getMonth() && t.getDate() < d.getDate())
    ) {
      age--;
    }
    return age;
  };

  /* =======================
     HANDLERS
  ======================= */
  useEffect(() => {
    let filtered = [...originalRowData];

    if (statusFilter !== "ALL") {
      filtered = filtered.filter((u) => u.status === statusFilter);
    }

    if (departmentFilter !== "ALL") {
      const dept = departments.find((d) => d.department === departmentFilter);
      filtered = filtered.filter((u) => u.departmentId === dept?.id);
    }

    if (quickFilterText) {
      filtered = filtered.filter((u) =>
        Object.values(u).some((val) =>
          val?.toString().toLowerCase().includes(quickFilterText),
        ),
      );
    }

    // ✅ ADD THIS PART
    const withDeptDisplay = filtered.map((user) => {
      const dept = departments.find((d) => d.id === user.departmentId);
      return {
        ...user,
        departmentDisplay: dept ? `${dept.department} ` : "",
        hobbies: user.hobbies || [],
        familyMembers: user.familyMembers || [{ ...emptyFamilyMember }],
      };
    });

    setRowData(withDeptDisplay);
  }, [
    statusFilter,
    departmentFilter,
    quickFilterText,
    originalRowData,
    departments,
  ]);

  const handleDropDownChange = (e) => {
    const { name, value } = e.target;

    if (name === "status") {
      setStatusFilter(value);
      return;
    }

    if (name === "departmentFilter") {
      setDepartmentFilter(value);
      return;
    }
  };

  const handleDeleteUser = async (row) => {
    if (!row?.id) return;

    try {
      setLoading(true);
      await deleteUser(row.id);
      showSuccess("User deleted successfully");
      loadUsers();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrors((p) => ({ ...p, [name]: "" }));

    if (name === "country") {
      setFormData({
        ...formData,
        departmentId: formData.departmentId, // store ID, not name
        department:
          departments.find((d) => d.id === formData.departmentId)?.department ||
          "",
        country: value,
        phoneNumber: COUNTRY_CODES[value] || "",
      });
      return;
    }

    if (name === "salary") {
      // Allow only numbers with up to 2 decimals
      if (/^(?!.*[eE+-])\d{0,15}(\.\d{0,2})?$/.test(value)) {
        setFormData({ ...formData, salary: value });
      }
      return;
    }

    if (name === "phoneNumber") {
      setFormData((prev) => ({
        ...prev,
        phoneNumber: value, // allow typing freely
      }));
      return;
    }

    if (name === "dateOfBirth") {
      setCalculatedAge(calculateAge(value));
    }

    setFormData({ ...formData, [name]: value });
  };

  const toggleHobby = (hobbyId) => {
    setFormData((prev) => ({
      ...prev,
      hobbies: prev.hobbies.includes(hobbyId)
        ? prev.hobbies.filter((hobbyid) => hobbyid !== hobbyId)
        : [...prev.hobbies, hobbyId],
    }));
  };

  const addFamilyMember = () => {
    if (formData.familyMembers.length >= 5) return;
    setFormData((p) => ({
      ...p,
      familyMembers: [...p.familyMembers, { ...emptyFamilyMember }],
    }));
  };

  const removeFamilyMember = (i) => {
    if (formData.familyMembers.length === 1) return;
    setFormData((p) => ({
      ...p,
      familyMembers: p.familyMembers.filter((_, idx) => idx !== i),
    }));
  };

  const handleFamilyChange = (index, field, value) => {
    setFormData((prev) => {
      const updatedMembers = [...(prev.familyMembers || [])];
      updatedMembers[index] = { ...updatedMembers[index], [field]: value };
      return { ...prev, familyMembers: updatedMembers };
    });
  };

  const handleImageUpload = (file) => {
    if (!file) return;

    // optional validation
    if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
      alert("Only JPG / PNG allowed");
      return;
    }

    if (file.size > 300 * 1024) {
      alert("Image must be under 300KB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        image: reader.result, // ✅ base64 saved in state
      }));
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setFormData((prev) => ({
      ...prev,
      image: "",
    }));
  };

  /* =======================
     ACTIONS (UPDATED)
  ======================= */

  const addUser = async (formData) => {
    if (!formData) return; // ❌ exit if null/undefined

    try {
      setLoading(true);

      const payload = {
        FirstName: formData.firstName || "",
        LastName: formData.lastName || "",
        UserName: formData.userName || "",
        Email: formData.email || "",
        Password: formData.password || "",
        Salary: Number(formData.salary) || 0,
        Country: formData.country || "India",
        PhoneNumber: formData.phoneNumber || "",
        DepartmentId: Number(formData.departmentId) || 0,
        IsActive: formData.isActive ?? true,
        Gender: formData.gender || "",
        DateOfBirth: "",
        Image: formData.image || "",
        hobbies: Array.isArray(fullUser.hobbies)
          ? fullUser.hobbies
              .map((name) => hobbies.find((h) => h.hobbyName === name)?.hobbyId)
              .filter(Boolean)
          : [],
        FamilyMembers: (formData.familyMembers || []).map((f) => ({
          UserFamilyId: f.id || 0,
          FirstName: f.firstName || "",
          LastName: f.lastName || "",
          Contact: f.contact || "",
          Relation: f.relation || "",
        })),
      };
      console.log("Saving user payload:", payload);
      await createUser(payload);
      showSuccess("User added successfully");
      loadUsers();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const saveUser = async () => {
    if (!formData) return;
    console.log(formData);
    try {
      setLoading(true);
      const payload = {
        Id: selectedUser?.id || 0, // send 0 or undefined for new user, existing Id for edit
        FirstName: formData.firstName || "",
        LastName: formData.lastName || "",
        UserName: formData.userName || "",
        Email: formData.email || "",
        Password: formData.password || "", // optional for edit
        Salary: Number(formData.salary) || 0,
        Country: formData.country || "India",
        PhoneNumber: formData.phoneNumber || "",
        DepartmentId: Number(formData.departmentId) || 0,
        IsActive: formData.isActive ?? true,
        Gender: formData.gender || "",
        DateOfBirth: formData.dateOfBirth
          ? new Date(formData.dateOfBirth).toISOString()
          : "",
        Image:
          formData.image && formData.image.startsWith("data:")
            ? formData.image
            : selectedUser?.image || "",

        HobbyIds:
          formData.hobbies?.length > 0
            ? formData.hobbies.map((h) => h.hobbyId)
            : [],

        FamilyMembers: (formData.familyMembers || []).map((f) => ({
          UserFamilyId: f.id || 0,
          FirstName: f.firstName || "",
          LastName: f.lastName || "",
          Contact: f.contact || "",
          Relation: f.relation || "",
        })),
      };

      const savedUser = await createUser(payload); // ✅ handles both add & edit
      setOriginalRowData((prev) => {
        const exists = prev.some((u) => u.id === savedUser.id);
        return exists
          ? prev.map((u) => (u.id === savedUser.id ? savedUser : u))
          : [...prev, savedUser];
      });
      setRowData((prev) => {
        const exists = prev.some((u) => u.id === savedUser.id);
        return exists
          ? prev.map((u) => (u.id === savedUser.id ? savedUser : u))
          : [...prev, savedUser];
      });

      showSuccess(
        selectedUser ? "User updated successfully" : "User added successfully",
      );

      // Update modal data as well
      setSelectedUser(savedUser);
      setFormData({
        ...formData,
        familyMembers:
          savedUser.familyMembers?.length > 0
            ? savedUser.familyMembers.map((f) => ({
                id: f.userFamilyId,
                firstName: f.FirstName || "",
                lastName: f.LastName || "",
                contact: f.Contact || "",
                relation: f.Relation || "",
              }))
            : [{ ...emptyFamilyMember }],
      });
    } catch (err) {
      console.error("Error saving user:", err);
    } finally {
      setLoading(false);
      setIsModalOpen(false); // optional: keep open if you want to see updated members immediately
      setEditMode(false);
      setSelectedUser(null);
    }
  };
  const validateAndSave = () => {
    let newErrors = {};
    let valid = true;

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First Name is Required";
      valid = false;
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last Name is required";
      valid = false;
    }

    if (!formData.userName.trim()) {
      newErrors.userName = "UserName is required";
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = "Enter a valid email address";
        valid = false;
      }
    }

    if (!editMode) {
      if (!formData.password) {
        newErrors.password = "Password is required";
        valid = false;
      } else {
        const passwordRegex =
          /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
        if (!passwordRegex.test(formData.password)) {
          newErrors.password = "Password is weak";
          valid = false;
        }
      }
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "DOB is required";
      valid = false;
    } else {
      const age = calculateAge(formData.dateOfBirth);
      if (age < 18) {
        newErrors.dateOfBirth = "User must be at least 18 years old";
        valid = false;
      }
    }

    if (!formData.salary) {
      newErrors.salary = "Salary is required";
      valid = false;
    }

    if (!formData.gender) {
      newErrors.gender = "Gender is required";
      valid = false;
    }

    if (!formData.departmentId) {
      newErrors.department = "Select a department";
      valid = false;
    }

    // ✅ FAMILY MEMBER VALIDATION (same pattern)
    formData.familyMembers.forEach((member, index) => {
      if (!member.firstName.trim()) {
        newErrors[`family_firstName_${index}`] =
          "Family First Name is required";
        valid = false;
      }

      if (!member.lastName.trim()) {
        newErrors[`family_lastName_${index}`] = "Family Last Name is required";
        valid = false;
      }

      if (!member.contact.trim()) {
        newErrors[`family_contact_${index}`] = "Family Contact is required";
        valid = false;
      }

      if (!member.relation.trim()) {
        newErrors[`family_relation_${index}`] = "Family Relation is required";
        valid = false;
      }
    });
    if (!valid) {
      setErrors(newErrors);

      setTimeout(() => {
        if (modalBodyRef.current) {
          const firstError = modalBodyRef.current.querySelector(".input-error");
          if (firstError) {
            firstError.scrollIntoView({ behavior: "smooth", block: "center" });
            firstError.focus();
          }
        }
      }, 0);

      return;
    }

    // ✅ IF VALID → SAVE
    saveUser();
  };

  /* =======================
     UI
  ======================= */
  const onSearchChange = (e) => {
    const value = e.target.value.toLowerCase(); // 👈 converts uppercase → lowercase

    setQuickFilterText(value);
  };
  const modalState = useMemo(
    () => ({
      isOpen: isModalOpen,
      formData,
      errors,
      calculatedAge,
      hobbiesOpen,
      editMode,
    }),
    [isModalOpen, formData, errors, calculatedAge, hobbiesOpen, editMode],
  );

  const modalHandlers = useMemo(
    () => ({
      onClose: () => {
        setIsModalOpen(false);
        setEditMode(false);
        setSelectedUser(null);
        setErrors({});
        setCalculatedAge(null);
      },
      onSave: validateAndSave,
      handleChange,
      toggleHobby,
      setHobbiesOpen,
      addFamilyMember,
      removeFamilyMember,
      handleFamilyChange,
      handleImageUpload,
      removeImage,
    }),
    [
      validateAndSave,
      handleChange,
      toggleHobby,
      setHobbiesOpen,
      addFamilyMember,
      removeFamilyMember,
      handleFamilyChange,
      handleImageUpload,
      removeImage,
    ],
  );

  const modalConfig = useMemo(
    () => ({
      HOBBIES_LIST: hobbies, // ✅ FROM BACKEND
      COUNTRY_CODES,
      modalBodyRef,
    }),
    [hobbies],
  );

  const formatForInputDate = (dob) => {
    if (!dob) return "";
    const d = new Date(dob);
    const month = `${d.getMonth() + 1}`.padStart(2, "0");
    const day = `${d.getDate()}`.padStart(2, "0");
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  };

  return (
    <>
      <main className="app-layout users-page">
        <div className="users-container">
          <h1>User Management</h1>

          <div className="users-actions">
            <div className="users-search">
              <input
                type="text"
                placeholder="Search users..."
                className="search-input"
                onChange={onSearchChange}
              />
            </div>
            <div className="users-filters">
              {/* ✅ Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => handleDropDownChange(e)}
                className="filter-select"
                name="status"
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>

              {/* ✅ Department Filter */}
              {/* ✅ Department Filter */}
              <select
                value={departmentFilter}
                onChange={(e) => handleDropDownChange(e)}
                className="filter-select"
                name="departmentFilter"
              >
                <option value="ALL">All Departments</option>
                {departments
                  .filter((d) => d.isActive)
                  .map((dept) => (
                    <option key={dept.id} value={dept.department}>
                      {dept.department}
                    </option>
                  ))}
              </select>

              {/* ❌ Clear Filters */}
              <button
                className="clear-filter-btn"
                onClick={() => {
                  setQuickFilterText("");
                  setStatusFilter("ALL");
                  setDepartmentFilter("ALL");
                }}
              >
                Clear Filters
              </button>
            </div>

            <button
              className="add-user-btn"
              onClick={() => {
                setEditMode(false);
                setSelectedUser(null);
                setErrors({});
                setCalculatedAge(null);
                setHobbiesOpen(false);

                setFormData({
                  firstName: "",
                  lastName: "",
                  userName: "",
                  email: "",
                  password: "",
                  salary: "",
                  country: "India",
                  phoneNumber: COUNTRY_CODES["India"],
                  departmentId: "",
                  isActive: true,
                  gender: "",
                  image: "",
                  hobbies: [],
                  dateOfBirth: "",

                  createdDate: new Date().toISOString(),
                  familyMembers: [{ ...emptyFamilyMember }],
                });

                setIsModalOpen(true);
              }}
            >
              Add User
            </button>
          </div>

          <div className="users-grid ag-theme-alpine">
            
            <AgGridReact
              //theme="legacy"
              
              
              getRowId={(params) => params.data.id.toString()}
              rowData={rowData}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              onCellClicked={async (event) => {
                if (event.colDef?.colId === "actions") return;

                const userId = event.data.id;

                try {
                  setLoading(true);

                  // ✅ Fetch the user from backend
                  const fullUser = await fetchUserById(userId);

                  if (!fullUser) return;

                  console.log(fullUser);

                  setSelectedUser(fullUser);
                  setEditMode(true);

                  setFormData({
                    firstName: fullUser.firstName || "",
                    lastName: fullUser.lastName || "",
                    userName: fullUser.userName || "",
                    email: fullUser.email || "",
                    password: "",
                    phoneNumber:
                      fullUser.phoneNumber ||
                      COUNTRY_CODES[fullUser.country || "India"],
                    salary:
                      fullUser.salary != null ? fullUser.salary.toString() : "",
                    isActive: fullUser.isActive ?? true,
                    departmentId: fullUser.departmentId || "",
                    department: fullUser.departmentDisplay || "",
                    gender: fullUser.gender || "",
                    dateOfBirth: fullUser.dateOfBirth
                      ? formatForInputDate(fullUser.dateOfBirth)
                      : "",
                    country: fullUser.country || "India",
                    image: fullUser.image || "",
                    hobbies: Array.isArray(fullUser.hobbies)
                      ? fullUser.hobbies
                      : [],
                    familyMembers: fullUser.familyMembers?.length
                      ? fullUser.familyMembers.map((f) => ({
                          id: f.userFamilyId || 0,
                          firstName: f.firstName,
                          lastName: f.lastName,
                          contact: f.contact,
                          relation: f.relation,
                        }))
                      : [{ ...emptyFamilyMember }],
                  });

                  setErrors({});
                  setCalculatedAge(
                    fullUser.dateOfBirth
                      ? calculateAge(fullUser.dateOfBirth)
                      : null,
                  );
                  setHobbiesOpen(false);
                  setIsModalOpen(true);
                } catch (err) {
                  console.error("Error fetching user details:", err);
                } finally {
                  setLoading(false);
                }
              }}
              onGridReady={onGridReady}
              enableBrowserTooltips={true}
              pagination
                onPaginationChanged={onPaginationChanged}
              paginationPageSize={10}
              paginationPageSizeSelector={[10, 20, 50, 100]}
            />
          </div>
<div className="page-info">
  Showing {currentPageRowCount} of {rowData.length} records
</div>

          <UserModal
            state={modalState}
            handlers={modalHandlers}
            config={modalConfig}
            apiBaseUrl="http://localhost:5149/api"
          />
        </div>
      </main>
    </>
  );
}
