// src/services/apiClient.js
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1').replace(/\/+$/, '');

export const TOKEN_STORAGE_KEY = 'rafi_admin_token';
export const USER_STORAGE_KEY = 'rafi_admin_user';

// Batas tunggu permintaan baca (GET) agar loading tidak menggantung selamanya.
const REQUEST_TIMEOUT_MS = 20000;

export class ApiError extends Error {
  constructor(message, { status = 500, errorCode = 'API_ERROR', errors = null, meta = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errorCode = errorCode;
    this.errors = errors;
    this.meta = meta;
  }
}

export const getStoredToken = () => {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
};

export const setStoredAuth = (token, user) => {
  try {
    if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
    if (user) localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // ignore storage errors
  }
};

export const clearStoredAuth = () => {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem('rafi_admin_auth');
  } catch {
    // ignore storage errors
  }
};

const buildUrl = (path, query) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);

  if (query && typeof query === 'object') {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
};

export async function apiRequest(path, { method = 'GET', body, query, auth = false, headers = {} } = {}) {
  const url = buildUrl(path, query);
  const requestHeaders = { ...headers };

  if (body !== undefined && !(body instanceof FormData)) {
    requestHeaders['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getStoredToken();
    if (token) {
      requestHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const controller = new AbortController();
  const timer = method === 'GET' ? setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS) : null;
  const timeoutError = () =>
    new ApiError('Server terlalu lama merespons. Silakan coba lagi.', { status: 0, errorCode: 'TIMEOUT' });

  let response;
  try {
    response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: body !== undefined ? (body instanceof FormData ? body : JSON.stringify(body)) : undefined,
      signal: controller.signal,
    });
  } catch {
    clearTimeout(timer);
    if (controller.signal.aborted) throw timeoutError();
    throw new ApiError('Tidak dapat terhubung ke server backend. Pastikan server API berjalan.', {
      status: 0,
      errorCode: 'NETWORK_ERROR',
    });
  }

  let payload = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }
  }
  clearTimeout(timer);
  if (controller.signal.aborted) throw timeoutError();

  if (!response.ok || (payload && payload.success === false)) {
    if (response.status === 401 && auth) {
      clearStoredAuth();
      window.dispatchEvent(new CustomEvent('rafi:auth-expired'));
    }

    const message = payload?.message || `Permintaan gagal (HTTP ${response.status}).`;
    throw new ApiError(message, {
      status: response.status,
      errorCode: payload?.meta?.errorCode || 'REQUEST_FAILED',
      errors: payload?.meta?.errors || null,
      meta: payload?.meta || null,
    });
  }

  return payload;
}

export async function apiDownloadFile(path, { query, auth = true, defaultFilename = 'export.csv' } = {}) {
  const url = buildUrl(path, query);
  const requestHeaders = {};

  if (auth) {
    const token = getStoredToken();
    if (token) {
      requestHeaders.Authorization = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: requestHeaders,
    });
  } catch {
    throw new ApiError('Tidak dapat terhubung ke server backend saat mengunduh file.', {
      status: 0,
      errorCode: 'NETWORK_ERROR',
    });
  }

  if (!response.ok) {
    let errPayload = null;
    try {
      errPayload = await response.json();
    } catch {
      errPayload = null;
    }
    if (response.status === 401 && auth) {
      clearStoredAuth();
      window.dispatchEvent(new CustomEvent('rafi:auth-expired'));
    }
    throw new ApiError(errPayload?.message || `Gagal mengunduh file (HTTP ${response.status}).`, {
      status: response.status,
      errorCode: errPayload?.meta?.errorCode || 'DOWNLOAD_FAILED',
    });
  }

  const blob = await response.blob();
  const disposition = response.headers.get('content-disposition') || '';
  const match = disposition.match(/filename="?([^"]+)"?/i);
  const filename = match ? match[1] : defaultFilename;

  const objectUrl = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(objectUrl);

  return { filename };
}

// Mengambil file yang dilindungi token admin (tidak bisa dibuka lewat tautan biasa).
export async function apiFetchBlob(path) {
  const token = getStoredToken();
  let response;
  try {
    response = await fetch(buildUrl(path), {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  } catch {
    throw new ApiError('Tidak dapat terhubung ke server backend saat membuka berkas.', {
      status: 0,
      errorCode: 'NETWORK_ERROR',
    });
  }

  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    if (response.status === 401) {
      clearStoredAuth();
      window.dispatchEvent(new CustomEvent('rafi:auth-expired'));
    }
    throw new ApiError(payload?.message || `Gagal membuka berkas (HTTP ${response.status}).`, {
      status: response.status,
      errorCode: payload?.meta?.errorCode || 'DOWNLOAD_FAILED',
    });
  }

  return response.blob();
}
