import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchDepartments } from "../services/departmentApi";
import { fetchUsers } from "../services/userApi";

const formatDateTime = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export default function DeptView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dept, setDept] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDepartmentDetails = async () => {
      try {
        // 1️⃣ Fetch departments
        const departments = await fetchDepartments();
        const selectedDept = departments.find(
          (d) => String(d.id) === String(id)
        );

        if (!selectedDept) {
          setDept(null);
          return;
        }

        // 2️⃣ Fetch users
        const users = await fetchUsers();

        // 3️⃣ Attach users using departmentId
        const usersInDept = users
          .filter((u) => String(u.departmentId) === String(selectedDept.id))
          .map((u) => `${u.firstName ?? ""} ${u.lastName ?? ""}`.trim());

        setDept({
          ...selectedDept,
          users: usersInDept,
        });
      } catch (err) {
        console.error("Error loading department view:", err);
      } finally {
        setLoading(false);
      }
    };

    loadDepartmentDetails();
  }, [id]);

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading...</p>;
  }

  if (!dept) {
    return (
      <main className="dept-view-page">
        <p>Department not found</p>
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </main>
    );
  }

  return (
    <main className="dept-view-page">
      <div className="report-card">
        <h1>{dept.department}</h1>

        <p>
          <strong>Department ID:</strong> {dept.id}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          <span className={dept.isActive ? "status-active" : "status-inactive"}>
            {dept.isActive ? "ACTIVE" : "INACTIVE"}
          </span>
        </p>

        <p>
          <strong>Created On:</strong>{" "}
          {formatDateTime(dept.createdDate)}
        </p>

        <p>
          <strong>Total Users:</strong> {dept.users.length}
        </p>

        <p>
          <strong>Users:</strong>
        </p>

        <ul>
          {dept.users.length > 0 ? (
            dept.users.map((u, index) => <li key={index}>{u}</li>)
          ) : (
            <li>No users</li>
          )}
        </ul>
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
    </main>
  );
}
