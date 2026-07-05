// Edit this to point at your deployed backend.
const API_BASE = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
  ? "http://localhost:8080"
  : "https://REPLACE-WITH-YOUR-BACKEND-URL";

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

async function apiFetch(path, options) {
  const res = await fetch(API_BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || "Request failed");
    err.fields = data.fields;
    throw err;
  }
  return data;
}

function fetchAllPosts() {
  return apiFetch("/article/1000/0");
}

function qs(name) {
  return new URLSearchParams(window.location.search).get(name);
}
