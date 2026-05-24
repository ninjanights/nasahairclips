const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(
  /\/+$/,
  ""
);

const apiRoute = (path) => `${API_BASE_URL}${path}`;

export const API_ROUTES = {
  apod: apiRoute("/api/apod"),
  apodRange: apiRoute("/api/apod/range"),
  newsDashboard: apiRoute("/api/newsdashboard"),
  cmeRange: apiRoute("/api/newsdashboard/cme-range"),
};
