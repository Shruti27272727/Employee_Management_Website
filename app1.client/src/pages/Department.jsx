import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { AgGridReact } from "ag-grid-react";
import { useState, useRef, useMemo, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";

import DeptModal from "../components/DeptModal";
import { AppContext } from "../context/AppContext";
import {
  fetchDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../services/departmentApi";
import { fetchUsers } from "../services/userApi";

import "../styles/Global1.css";

export default function Department() {
  const { confirm } = useContext(AppContext);
  const navigate = useNavigate();
  const gridApiRef = useRef(null);

  const [originalRowData, setOriginalRowData] = useState([]);
  const [rowData, setRowData] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");

  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [deptData, setDeptData] = useState({
    DeptName: "",
    DeptCode: "",
    Description: "",
    isActive: true,
createdDate: "",
  });
  const [errors, setErrors] = useState({});


  // This will dynamically filter departments based on Add/Edit mode
const modalDeptOptions = useMemo(() => {
  if (editMode) {
    // Edit: show all departments
    return originalRowData;
  }
  // Add: show only active departments
  return originalRowData.filter((d) => d.isActive);
}, [originalRowData, editMode]);


  /** ───────────── Load Departments + Users ───────────── */
  useEffect(() => {
    const loadData = async () => {
      try {
        const [depts, users] = await Promise.all([fetchDepartments(), fetchUsers()]);

        // Attach users to departments
        const deptMap = depts.map((d) => {
          const deptUsers = users
            .filter((u) => String(u.departmentId) === String(d.id))
            .map((u) => `${u.firstName ?? ""} ${u.lastName ?? ""}`.trim());
          return { ...d, users: deptUsers };
        });

        setOriginalRowData(deptMap);
        setRowData(deptMap);
      } catch (err) {
        console.error("Error loading departments:", err);
      }
    };
    loadData();
  }, []);

  /** ───────────── Filters ───────────── */
  useEffect(() => {
    let filteredData = [...originalRowData];

    if (filterText) {
      filteredData = filteredData.filter((d) =>
        d.department.toLowerCase().includes(filterText)
      );
    }

    if (departmentFilter !== "ALL") {
      filteredData = filteredData.filter(
        (dept) => dept.department === departmentFilter
      );
    }

    setRowData(filteredData);
  }, [filterText, departmentFilter, originalRowData]);

  const onSearchChange = (e) => setFilterText(e.target.value.toLowerCase());
  const handleDropDown = (e) => setDepartmentFilter(e.target.value);

  /** ───────────── Format Date ───────────── */
  const formatDateTime = (value) => {
    if (!value) return "";
    const d = new Date(value);
    return isNaN(d.getTime())
      ? ""
      : d.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
  };

  /** ───────────── Status Toggle ───────────── */
  const StatusToggleRenderer = (props) => {
const onToggle = (e) => {
  e.stopPropagation();
  const newStatus = !props.data.isActive;

  confirm({
    title: newStatus ? "Activate Department" : "Deactivate Department",
    description: `Are you sure you want to ${newStatus ? "activate" : "deactivate"} this department?`,
    onConfirm: async () => {
      try {
        // 1️⃣ Update locally first
        setOriginalRowData(prev =>
          prev.map(d =>
            d.id === props.data.id ? { ...d, isActive: newStatus } : d
          )
        );
        setRowData(prev =>
          prev.map(d =>
            d.id === props.data.id ? { ...d, isActive: newStatus } : d
          )
        );

        gridApiRef.current?.refreshCells({ force: true });

        // 2️⃣ Persist change in backend
        await updateDepartment(props.data.id, {
          Department: props.data.department,
          DeptCode: props.data.deptCode,
          Description: props.data.description,
          IsActive: newStatus,
        });
      } catch (err) {
        console.error("Error updating status:", err);
      }
    },
  });
};


    return (
      <div onClick={(e) => e.stopPropagation()}>
        <label className="switch">
          <input type="checkbox" checked={props.data.isActive} onChange={onToggle} />
          <span className="slider round"></span>
        </label>
      </div>
    );
  };

  /** ───────────── Column Definitions ───────────── */
  const columnDefs = useMemo(
    () => [
      { headerName: "Department ID", field: "id" },
      { headerName: "Department Name", valueGetter: (p) => p.data.department ?? "" },
      { headerName: "Status", field: "isActive", cellRenderer: StatusToggleRenderer },
      { headerName: "Users", valueGetter: (p) => p.data.users.join(", ") },
 {
  headerName: "Created On",
  field: "createDate",
  valueFormatter: p =>
    p.value ? new Date(p.value).toLocaleDateString("en-GB") : "-"
},



      {
        headerName: "Actions",
        colId: "Actions",
        suppressCellClick: true,
        cellRenderer: (params) => {
          const hasUsers = params.data.users?.length > 0;
          return (
            <div style={{ display: "flex", gap: "12px" }}>
              <span style={{ cursor: "pointer" }} onClick={() => navigate(`/department/${params.data.id}`)}>👁</span>
              <span
                style={{
                  cursor: hasUsers ? "not-allowed" : "pointer",
                  color: hasUsers ? "gray" : "red",
                  opacity: hasUsers ? 0.5 : 1,
                }}
                onClick={() => !hasUsers && handleDeleteDepartment(params.data.id)}
              >
                🗑
              </span>
            </div>
          );
        },
      },
    ],
    []
  );

  /** ───────────── Delete Department ───────────── */
const handleDeleteDepartment = async (deptId) => {
  confirm({
    title: "Delete Department",
    description: "Are you sure you want to delete this department?",
    onConfirm: async () => {
      try {
        // 1️⃣ Delete from backend (hard delete)
        await deleteDepartment(deptId);

        // 2️⃣ Remove from frontend state immediately
        setOriginalRowData(prev => prev.filter(d => d.id !== deptId));
        setRowData(prev => prev.filter(d => d.id !== deptId));

        // ✅ Optional: refresh AG Grid visually
        gridApiRef.current?.refreshCells({ force: true });

      } catch (err) {
        console.error("Error deleting department:", err);
      }
    },
  });
};


  /** ───────────── Row Click for Edit ───────────── */
  const handleRowClick = (params) => {
    const clickedColumn = params.event?.target?.closest("[col-id]")?.getAttribute("col-id");
    if (clickedColumn === "Actions" || clickedColumn === "isActive") return;

    setEditMode(true);
    setDeptData({
      DeptName: params.data.department,
      DeptCode: params.data.deptCode,
      Description: params.data.description,
      isActive: params.data.isActive,
        createdDate: params.data.createdDate,
      id: params.data.id,
    });
    setErrors({});
    setIsDeptModalOpen(true);
  };

  /** ───────────── Validate & Save ───────────── */
  const validateValues = () => {
    let newErrors = {};
    let valid = true;

    if (!deptData.DeptName.trim()) {
      newErrors.DeptName = "Department Name is required";
      valid = false;
    }
    if (!deptData.DeptCode.trim()) {
      newErrors.DeptCode = "Department Code is required";
      valid = false;
    }
    if (!deptData.Description.trim()) {
      newErrors.Description = "Description is required";
      valid = false;
    } else if (deptData.Description.length > 250) {
      newErrors.Description = "Max 250 characters allowed";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const validateAndSave = async () => {
    if (!validateValues()) return;

    const payload = {
      Department: deptData.DeptName,
      DeptCode: deptData.DeptCode,
      Description: deptData.Description,
      IsActive: deptData.isActive,
    };

    try {
      if (editMode) {
        await updateDepartment(deptData.id, payload);
      } else {
        await createDepartment(payload);
      }

      const depts = await fetchDepartments();
      const users = await fetchUsers();
      const deptMap = depts.map((d) => ({
        ...d,
        users: users
          .filter((u) => String(u.departmentId) === String(d.id))
          .map((u) => `${u.firstName ?? ""} ${u.lastName ?? ""}`.trim()),
      }));

      setOriginalRowData(deptMap);
      setRowData(deptMap);
      setIsDeptModalOpen(false);
      setEditMode(false);
    } catch (err) {
      console.error("Error saving department:", err);
    }
  };


  const deptModalHandlers = {
    onClose: () => {
      setIsDeptModalOpen(false);
      setEditMode(false);
      setErrors({});
    },
    onSave: validateAndSave,
    handleChange: (e) =>
      setDeptData((prev) => ({ ...prev, [e.target.name]: e.target.value })),
  };

  return (
    <main className="dept-page-wrapper">
      <div className="dept-page">
        {/* Header */}
        <div className="dept-header">
          <h1>Department Management</h1>
          <button
            className="add-dept-btn"
            onClick={() => {
              setEditMode(false);
              setDeptData({ DeptName: "", DeptCode: "", Description: "", isActive: true });
              setErrors({});
              setIsDeptModalOpen(true);
            }}
          >
            + Add Department
          </button>
        </div>

        {/* Filters */}
        <div className="dept-filters">
          <input type="text" placeholder="Search department..." className="search-input" onChange={onSearchChange} />
          <select value={departmentFilter} onChange={handleDropDown}>
            <option value="ALL">All Departments</option>
            {originalRowData.map((d) => (
              <option key={d.id} value={d.department}>
                {d.department}
              </option>
            ))}
          </select>
          <button className="clear-filter-btn" onClick={() => { setFilterText(""); setDepartmentFilter("ALL"); }}>
            Clear
          </button>
        </div>

        {/* Grid */}
        <div className="dept-grid-card ag-theme-alpine">
          <AgGridReact
          theme={"legacy"}
            columnDefs={columnDefs}
            rowData={rowData}
            quickFilterText={filterText}
            pagination
            paginationPageSize={10}
            rowHeight={55}
            onRowClicked={handleRowClick}
            onGridReady={(params) => (gridApiRef.current = params.api)}
          />
        </div>

        {/* Modal */}
     <DeptModal 
  state={{ isOpen: isDeptModalOpen, deptData, errors, editMode, deptOptions: modalDeptOptions }} 
  handlers={deptModalHandlers} 
/>

      </div>
    </main>
  );
}
