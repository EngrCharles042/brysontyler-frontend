import { getToken, clearToken } from "./token";
import { useAuthStore } from "@/store/useAuthStore";

// Base URL of the Express/Render backend
const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

// Prevent multiple redirect-on-expiry calls
let isLoggingOut = false;
let isRedirectingToMaintenance = false;

function currentUserRole() {
  try {
    return useAuthStore.getState().user?.role || null;
  } catch {
    return null;
  }
}

async function request(url, method, payload, config = {}) {
  const controller = new AbortController();
const timeout = config.timeout ?? 60000;
  const id = setTimeout(() => controller.abort(), timeout);

  // Allow absolute URLs to pass through
  const fullUrl = /^https?:\/\//.test(url) ? url : `${API_BASE}${url}`;
  const token = getToken();
    const isFormData = payload instanceof FormData;

  try {
    const res = await fetch(fullUrl, {
      method,

headers: {
  ...(isFormData ? {} : { "Content-Type": "application/json" }),
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
  ...(API_BASE.includes("ngrok") ? { "ngrok-skip-browser-warning": "true" } : {}),
  ...(config.headers || {}),
},

body: payload
  ? isFormData
    ? payload
    : JSON.stringify(payload)
  : undefined,
      signal: controller.signal,
      ...config,
    });

    const data = await res.json().catch(() => ({}));

    if (res.status === 401 && !isLoggingOut) {
      isLoggingOut = true;
      clearToken();
      window.location.href = "/login";
      throw new Error("Session expired");
    }

    if (
      res.status === 503 &&
      data?.maintenance === true &&
      currentUserRole() !== "admin" &&
      !isRedirectingToMaintenance &&
      window.location.pathname !== "/maintenance"
    ) {
      isRedirectingToMaintenance = true;
      window.location.href = "/maintenance";
      throw new Error("Platform under maintenance");
    }

   if (!res.ok) {
  console.log("BACKEND ERROR:", data);
  throw new Error(data.message || data.error || "Request failed");
}

    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Request timeout");
    }

    const errorMessage =
      error?.message || error?.error || "Network error";

    throw new Error(errorMessage);
  } finally {
    clearTimeout(id);
  }
}

export default request;