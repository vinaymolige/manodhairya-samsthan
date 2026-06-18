const DEFAULT_BACKEND_API_BASE_URL = "http://127.0.0.1:8080/api/v1";

export function getBackendApiBaseUrl() {
  return process.env.BACKEND_API_BASE_URL || DEFAULT_BACKEND_API_BASE_URL;
}

export function getBackendApiUrl(path: string) {
  const baseUrl = getBackendApiBaseUrl();
  return new URL(path.startsWith("/") ? path : `/${path}`, baseUrl).toString();
}

export async function forwardJsonToBackend(path: string, body: unknown, init: RequestInit = {}) {
  return fetch(getBackendApiUrl(path), {
	...init,
	method: init.method || "POST",
	headers: {
	  "Content-Type": "application/json",
	  ...(init.headers || {})
	},
	body: typeof body === "string" ? body : JSON.stringify(body)
  });
}

export async function forwardRawToBackend(path: string, body: string, init: RequestInit = {}) {
  return fetch(getBackendApiUrl(path), {
	...init,
	method: init.method || "POST",
	body
  });
}

