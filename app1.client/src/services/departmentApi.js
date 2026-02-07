// services/departmentApi.js
const BASE_URL = "http://localhost:5149/api/departments";

export const fetchDepartments = async () => {
  const res = await fetch(`${BASE_URL}/all`);
  if (!res.ok) throw new Error("Failed to fetch departments");
  return res.json();
};

// Dropdowns / users page (ACTIVE ONLY)
export const fetchActiveDepartments = async () => {
  const res = await fetch(`${BASE_URL}/GetActive`);
  if (!res.ok) throw new Error("Failed to fetch active departments");
  return res.json();
};
export const createDepartment = async (data) => {
  const res = await fetch(`${BASE_URL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to create department");
  return res.json();
};

export const updateDepartment = async (id, data) => {
  const res = await fetch(`${BASE_URL}/Update/${id}`, {
    method: "POST",   // 👈 POST instead of PUT
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to update department");
  return res.json();
};


export const deleteDepartment = async (id) => {
  const res = await fetch(`${BASE_URL}/Delete/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete department");
};

