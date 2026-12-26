import axios, { getAdapter } from "axios";
import { demoResponse } from "../../lib/demoData";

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

// Static preview builds have no backend: when a request never reaches one
// (no network answer at all), answer it from the bundled demo dataset so the
// screens still render. A real backend always wins - this never fires then.
const baseAdapter = getAdapter(axios.defaults.adapter);

api.defaults.adapter = async (config) => {
  try {
    return await baseAdapter(config);
  } catch (error) {
    const demo = demoResponse(config);
    if (demo) return demo;
    throw error;
  }
};

export function authHeaders(extra = {}) {
  const token = localStorage.getItem("token");

  return {
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

export default api;
