const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

export const getStoredAuth = () => {
  const saved = localStorage.getItem("movieapp_auth");
  if (!saved) return null;

  try {
    return JSON.parse(saved);
  } catch {
    localStorage.removeItem("movieapp_auth");
    localStorage.removeItem("movieapp_user");
    localStorage.removeItem("movieapp_token");
    return null;
  }
};

export const saveStoredAuth = ({ user, token }) => {
  const auth = { user, token };
  localStorage.setItem("movieapp_auth", JSON.stringify(auth));
  localStorage.setItem("movieapp_user", JSON.stringify(user));
  localStorage.setItem("movieapp_token", token);
  return auth;
};

export const clearStoredAuth = () => {
  localStorage.removeItem("movieapp_auth");
  localStorage.removeItem("movieapp_user");
  localStorage.removeItem("movieapp_token");
};

export const apiRequest = async (path, options = {}) => {
  const auth = getStoredAuth();
  const headers = {
    Accept: "application/json",
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(auth?.token ? { Authorization: `Bearer ${auth.token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const message =
      data?.message ||
      Object.values(data?.errors || {}).flat().join("\n") ||
      "Something went wrong";
    throw new Error(message);
  }

  return data;
};

export const assetUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;

  const backendUrl = API_BASE_URL.replace(/\/api\/?$/, "");
  return `${backendUrl}/${path.replace(/^\.\//, "")}`;
};
