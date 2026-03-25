import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginRequest = (payload) => api.post('/auth/login', payload);

export const fetchData = () => api.get('/data');
export const createData = (payload) => api.post('/data', payload);
export const updateData = (id, payload) => api.put(`/data/${id}`, payload);
export const deleteData = (id) => api.delete(`/data/${id}`);

export default api;
