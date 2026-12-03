import type {
  BusinessSolution,
  Inquiry,
  Manager,
  NewInquiryPayload,
  Product,
  SiteContent,
} from "../types/content";

const TOKEN_STORAGE_KEY = "effect_admin_token";

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

function authHeaders(extra?: Record<string, string>): HeadersInit {
  const token = getStoredToken();
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(extra ?? {}),
  };
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `HTTP ${response.status}`);
  }
  if (response.status === 204) {
    return undefined as T;
  }
  return response.json() as Promise<T>;
}

export async function fetchSiteContent(): Promise<SiteContent> {
  const contentUrl = window.location.hostname.endsWith(".github.io")
    ? "/effect-cleaning/content.json"
    : "/api/content";
  const res = await fetch(contentUrl);
  return handleResponse<SiteContent>(res);
}

export async function saveFullContent(content: SiteContent): Promise<SiteContent> {
  const res = await fetch("/api/content", {
    method: "PUT",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(content),
  });
  return handleResponse<SiteContent>(res);
}

export async function createProduct(product: Product): Promise<Product> {
  const res = await fetch("/api/products", {
    method: "POST",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(product),
  });
  return handleResponse<Product>(res);
}

export async function updateProduct(product: Product): Promise<Product> {
  const res = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
    method: "PUT",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(product),
  });
  return handleResponse<Product>(res);
}

export async function deleteProduct(id: string): Promise<void> {
  const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  await handleResponse<void>(res);
}

export async function createManager(manager: Manager): Promise<Manager> {
  const res = await fetch("/api/managers", {
    method: "POST",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(manager),
  });
  return handleResponse<Manager>(res);
}

export async function updateManager(manager: Manager): Promise<Manager> {
  const res = await fetch(`/api/managers/${encodeURIComponent(manager.id)}`, {
    method: "PUT",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(manager),
  });
  return handleResponse<Manager>(res);
}

export async function deleteManager(id: string): Promise<void> {
  const res = await fetch(`/api/managers/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  await handleResponse<void>(res);
}

export async function updateSolution(solution: BusinessSolution): Promise<BusinessSolution> {
  const res = await fetch(`/api/solutions/${encodeURIComponent(solution.id)}`, {
    method: "PUT",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(solution),
  });
  return handleResponse<BusinessSolution>(res);
}

export async function submitInquiry(payload: NewInquiryPayload): Promise<Inquiry> {
  const res = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<Inquiry>(res);
}

export async function fetchInquiries(): Promise<Inquiry[]> {
  const res = await fetch("/api/inquiries", {
    headers: authHeaders(),
  });
  return handleResponse<Inquiry[]>(res);
}

export async function deleteInquiry(id: string): Promise<void> {
  const res = await fetch(`/api/inquiries/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  await handleResponse<void>(res);
}

export async function uploadImageFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch("/api/upload", {
    method: "POST",
    headers: authHeaders(),
    body: formData,
  });
  const data = await handleResponse<{ url: string }>(res);
  return data.url;
}

export async function loginAdmin(username: string, password: string): Promise<string> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await handleResponse<{ token: string }>(res);
  setStoredToken(data.token);
  return data.token;
}

export async function checkAdminSession(): Promise<boolean> {
  const token = getStoredToken();
  if (!token) {
    return false;
  }
  const res = await fetch("/api/auth/check", {
    headers: authHeaders(),
  });
  return res.ok;
}
