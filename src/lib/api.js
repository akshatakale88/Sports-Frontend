import axios from 'axios';
 
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:9092/sports-league',
  withCredentials: true,
});
 
// Optional: Add authorization token (for future login system)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
 
api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('[API ERROR]', err?.response?.status, err?.response?.data);
    throw err;
  }
);
 
// ✅ Teams API
export const TeamsAPI = {
  list: () => api.get('/teams'),
  getById: (id) => api.get(`/teams/${id}`),
  create: (data) => api.post('/teams', data),
  update: (id, data) => api.put(`/teams/${id}`, data),
  remove: (id) => api.delete(`/teams/${id}`),
};
 
// ✅ Players API
export const PlayersAPI = {
  list: () => api.get('/players'),
  getById: (id) => api.get(`/players/${id}`),
  create: (data) => api.post('/players', data),
  update: (id, data) => api.put(`/players/${id}`, data),
  remove: (id) => api.delete(`/players/${id}`),
};
 
// ✅ Fixtures API
export const FixturesAPI = {
  list: () => api.get('/fixtures'),
  getById: (id) => api.get(`/fixtures/${id}`),
  create: (data) => api.post('/fixtures', data),
  update: (id, data) => api.put(`/fixtures/${id}`, data),
  remove: (id) => api.delete(`/fixtures/${id}`),
};
 
// ✅ Results API
export const ResultsAPI = {
  list: () => api.get('/results'),
  getById: (id) => api.get(`/results/${id}`),
  create: (data) => api.post('/results', data),
  update: (id, data) => api.put(`/results/${id}`, data),
  remove: (id) => api.delete(`/results/${id}`),
};
 
export default api;