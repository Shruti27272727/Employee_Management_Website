import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchUserById } from "../services/userApi"; // use dedicated API

export default function UserView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      setLoading(true);
      try {
        const data = await fetchUserById(Number(id)); // fetch single user
        setUser(data || null);
      } catch (err) {
        console.error("Error fetching user:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, [id]);

  if (loading) return <h2>Loading user...</h2>;
  if (!user) return <h2>User not found</h2>;

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d instanceof Date && !isNaN(d)
      ? d.toLocaleDateString("en-IN")
      : "N/A";
  };

  const formatDateTime = (dateStr) => {
    const d = new Date(dateStr);
    return d instanceof Date && !isNaN(d) ? d.toLocaleString("en-IN") : "N/A";
  };

  return (
    <main className="first-block">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="report-card">
        {/* PROFILE HEADER */}
        <div className="profile-header">
          {user.image ? (
            <img src={user.image} alt="Profile" className="profile-image" />
          ) : (
            <div className="profile-placeholder">
              {user.firstName?.[0]}
              {user.lastName?.[0]}
            </div>
          )}

          <div>
            <h1>
              {user.firstName} {user.lastName}
            </h1>
            <p>
              {user.userName}, {user.country || "N/A"}
            </p>
          </div>
        </div>

        <div className="report-columns">
          {/* PERSONAL DETAILS */}
          <div className="column personal-column">
            <h2>Personal Details</h2>
            <p>
              <strong>Contact:</strong> {user.phoneNumber || "N/A"}
            </p>
            <p>
              <strong>Email:</strong> {user.email || "N/A"}
            </p>
            <p>
              <strong>DOB:</strong> {formatDate(user.dateOfBirth)}
            </p>
            <p>
              <strong>Created on:</strong> {formatDateTime(user.createdDate)}
            </p>
            <p>
              <strong>Gender:</strong> {user.gender || "N/A"}
            </p>
            <p>
              <strong>Salary:</strong> {user.salary ? `₹${user.salary}` : "N/A"}
            </p>
            <p>
              <strong>Department:</strong>{" "}
              {user.department || user.departmentDisplay || "N/A"}
            </p>
            <p>
              <strong>Status:</strong> {user.status || "N/A"}
            </p>
            <p>
              <strong>Hobbies:</strong>{" "}
              {user.hobbies?.length
                ? user.hobbies.map((h) => h.hobbyName).join(", ")
                : "N/A"}
            </p>
          </div>

          {/* FAMILY DETAILS */}
          <div className="column family-column">
            <h2>Family Details</h2>
            {user.familyMembers?.length ? (
              user.familyMembers.map((m, i) => (
                <div key={i} className="family-card">
                  <p>
                    <strong>Name:</strong> {m.firstName} {m.lastName}
                  </p>
                  <p>
                    <strong>Relation:</strong> {m.relation || "N/A"}
                  </p>
                  <p>
                    <strong>Contact:</strong> {m.contact || "N/A"}
                  </p>
                </div>
              ))
            ) : (
              <p>No family details available</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
