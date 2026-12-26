import axios from "axios";

// The API lives on the Laravel dev server. VITE_API_URL only exists so the
// same build can be pointed at a running backend from another origin while
// testing; without it every request goes to the local backend exactly as before.
const baseURL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export function authHeaders(extra = {}) {
  const token = localStorage.getItem("token");

  return {
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

export default api;
