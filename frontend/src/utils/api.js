import axios from "axios";

// The menu site is served by the same Laravel app (same domain), so by default
// the API and uploaded files are reached with relative URLs. Override them in
// .env.development (or .env.local) to work against another server.
const withSlash = (url) => (url.endsWith("/") ? url : `${url}/`);

const BASE_URL = withSlash(import.meta.env.VITE_API_URL || "/api/");
export const STORAGE_URL = withSlash(import.meta.env.VITE_STORAGE_URL || "/storage/");

/** URL of a file on the public storage disk, e.g. "images/a.png" -> "/storage/images/a.png". */
export const storageUrl = (path) => {
  if (!path) return "";
  return STORAGE_URL + String(path).replace(/^\/+/, "").replace(/^public\//, "");
};

// Rejects on failure so <Await errorElement> shows the error page instead of
// the page crashing on undefined data.
export const getData = (params, endpoint) =>
  axios.get(`${BASE_URL}${encodeURIComponent(params.username)}${endpoint}`);

export const httpRequests = axios.create({
  baseURL: BASE_URL,
});
