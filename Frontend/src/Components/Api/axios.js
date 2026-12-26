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

// True on the published static preview, where there is no backend at all.
const demoBuild = import.meta.env.VITE_DEMO === "true";
let demoFallbackUsed = false;

export function isDemoMode() {
  return demoBuild || demoFallbackUsed;
}

api.defaults.adapter = async (config) => {
  try {
    return await baseAdapter(config);
  } catch (error) {
    // A real answer from a backend always wins, errors included: a 4xx/5xx
    // must reach the screen as an error, never as demo success. Only a request
    // that never reached a server at all falls back to the bundled data.
    if (error?.response) throw error;

    const demo = demoResponse(config);
    if (demo) {
      demoFallbackUsed = true;
      return demo;
    }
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
