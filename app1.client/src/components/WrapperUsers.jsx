
const API_BASE = "http://localhost:5149/api";

const request = async (endpoint, options = {}) => {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let errorMessage = "Request failed";
    try {
      errorMessage = await response.text();
    } catch {}
    throw new Error(errorMessage);
  }

  // DELETE → 204 No Content
  if (response.status === 204) return null;

  return response.json();
};

// 👇 HTTP helpers
export const get = (url) =>
  request(url, { method: "GET" });

export const post = (url, data) =>
  request(url, { method: "POST", body: JSON.stringify(data) });
export const del = (url) =>
  request(url, { method: "DELETE" });

// optional (future-proof)
export const put = (url, data) =>
  request(url, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export default request;
