import axios from 'axios';

const isLocalHost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
const API_BASE = isLocalHost ? '' : import.meta.env.VITE_API_URL || '';
const ADMIN_TOKEN_KEY = 'tso_admin_token';

export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 45000,
});

export function getAdminToken() {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(ADMIN_TOKEN_KEY) || '';
}

export function setAdminToken(token) {
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem(ADMIN_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
  }
}

export function clearAdminToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(ADMIN_TOKEN_KEY);
}

function adminHeaders() {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function resolveAssetUrl(assetPath) {
  if (!assetPath) return '';
  if (/^https?:\/\//i.test(assetPath) || assetPath.startsWith('data:')) {
    return assetPath;
  }
  return API_BASE ? `${API_BASE.replace(/\/+$/, '')}${assetPath}` : assetPath;
}

export const resourcesApi = {
  getAll: async (params = {}) => {
    const { data } = await apiClient.get('/api/resources', { params });
    return data;
  },
  getStats: async () => {
    const { data } = await apiClient.get('/api/resources/stats');
    return data;
  },
  getFeatured: async (limit = 6) => {
    const { data } = await apiClient.get('/api/resources/featured', { params: { limit } });
    return data;
  },
  search: async (q, params = {}) => {
    const { data } = await apiClient.get('/api/resources/search', { params: { q, ...params } });
    return data;
  },
  getByCategory: async (category, params = {}) => {
    const { data } = await apiClient.get(`/api/resources/category/${encodeURIComponent(category)}`, {
      params,
    });
    return data;
  },
  getByType: async (type, params = {}) => {
    const { data } = await apiClient.get(`/api/resources/type/${encodeURIComponent(type)}`, {
      params,
    });
    return data;
  },
  getBySlug: async (slug) => {
    const { data } = await apiClient.get(`/api/resources/${encodeURIComponent(slug)}`);
    return data;
  },
};

export const leadsApi = {
  submit: async (payload) => {
    const { data } = await apiClient.post('/api/leads', payload);
    return data;
  },
};

export const coursesApi = {
  getAll: async () => {
    const { data } = await apiClient.get('/api/courses');
    return data;
  },
  getBySlug: async (slug) => {
    const { data } = await apiClient.get(`/api/courses/${encodeURIComponent(slug)}`);
    return data;
  },
};

export const careersApi = {
  getRoles: async () => {
    const { data } = await apiClient.get('/api/careers/roles');
    return data;
  },
  apply: async (payload) => {
    const { data } = await apiClient.post('/api/careers/apply', payload);
    return data;
  },
};

export const adminApi = {
  login: async (email, password) => {
    const { data } = await apiClient.post('/api/admin/login', { email, password });
    return data;
  },
  me: async () => {
    const { data } = await apiClient.get('/api/admin/me', { headers: adminHeaders() });
    return data;
  },
  getOverview: async () => {
    const { data } = await apiClient.get('/api/admin/overview', { headers: adminHeaders() });
    return data;
  },
  listLeads: async (params = {}) => {
    const { data } = await apiClient.get('/api/admin/leads', {
      params,
      headers: adminHeaders(),
    });
    return data;
  },
  updateLead: async (id, payload) => {
    const { data } = await apiClient.patch(`/api/admin/leads/${encodeURIComponent(id)}`, payload, {
      headers: adminHeaders(),
    });
    return data;
  },
  deleteLead: async (id) => {
    const { data } = await apiClient.delete(`/api/admin/leads/${encodeURIComponent(id)}`, {
      headers: adminHeaders(),
    });
    return data;
  },
  listResources: async (params = {}) => {
    const { data } = await apiClient.get('/api/admin/resources', {
      params,
      headers: adminHeaders(),
    });
    return data;
  },
  createResource: async (payload) => {
    const { data } = await apiClient.post('/api/admin/resources', payload, {
      headers: adminHeaders(),
    });
    return data;
  },
  updateResource: async (id, payload) => {
    const { data } = await apiClient.patch(
      `/api/admin/resources/${encodeURIComponent(id)}`,
      payload,
      { headers: adminHeaders() }
    );
    return data;
  },
  deleteResource: async (id) => {
    const { data } = await apiClient.delete(`/api/admin/resources/${encodeURIComponent(id)}`, {
      headers: adminHeaders(),
    });
    return data;
  },
  listCourses: async () => {
    const { data } = await apiClient.get('/api/admin/courses', { headers: adminHeaders() });
    return data;
  },
  createCourse: async (payload) => {
    const { data } = await apiClient.post('/api/admin/courses', payload, {
      headers: adminHeaders(),
    });
    return data;
  },
  updateCourse: async (id, payload) => {
    const { data } = await apiClient.patch(
      `/api/admin/courses/${encodeURIComponent(id)}`,
      payload,
      { headers: adminHeaders() }
    );
    return data;
  },
  deleteCourse: async (id) => {
    const { data } = await apiClient.delete(`/api/admin/courses/${encodeURIComponent(id)}`, {
      headers: adminHeaders(),
    });
    return data;
  },
  listCareerRoles: async () => {
    const { data } = await apiClient.get('/api/admin/careers/roles', {
      headers: adminHeaders(),
    });
    return data;
  },
  createCareerRole: async (payload) => {
    const { data } = await apiClient.post('/api/admin/careers/roles', payload, {
      headers: adminHeaders(),
    });
    return data;
  },
  updateCareerRole: async (id, payload) => {
    const { data } = await apiClient.patch(
      `/api/admin/careers/roles/${encodeURIComponent(id)}`,
      payload,
      { headers: adminHeaders() }
    );
    return data;
  },
  deleteCareerRole: async (id) => {
    const { data } = await apiClient.delete(`/api/admin/careers/roles/${encodeURIComponent(id)}`, {
      headers: adminHeaders(),
    });
    return data;
  },
  listCareerApplications: async (params = {}) => {
    const { data } = await apiClient.get('/api/admin/careers/applications', {
      params,
      headers: adminHeaders(),
    });
    return data;
  },
  updateCareerApplication: async (id, payload) => {
    const { data } = await apiClient.patch(
      `/api/admin/careers/applications/${encodeURIComponent(id)}`,
      payload,
      { headers: adminHeaders() }
    );
    return data;
  },
  deleteCareerApplication: async (id) => {
    const { data } = await apiClient.delete(
      `/api/admin/careers/applications/${encodeURIComponent(id)}`,
      { headers: adminHeaders() }
    );
    return data;
  },
};
