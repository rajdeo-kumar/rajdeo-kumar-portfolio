import axios from 'axios'

const API_BASE = 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
})

export const profileApi = {
  getAll: () => api.get('/profile'),
  getById: (id) => api.get(`/profile/${id}`),
  create: (data) => api.post('/profile', data),
  update: (id, data) => api.put(`/profile/${id}`, data),
  uploadResume: (id, file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post(`/profile/${id}/resume`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
  delete: (id) => api.delete(`/profile/${id}`),
}

export const authApi = {
  signup: (data) => api.post('/auth/signup', data),
  loginEmail: (data) => api.post('/auth/login/email', data),
  sendOtp: (data) => api.post('/auth/login/otp/send', data),
  verifyOtp: (data) => api.post('/auth/login/otp/verify', data),
  getAdminUser: (id) => api.get(`/auth/admin/${id}`),
  updateAdminUser: (id, data) => api.put(`/auth/admin/${id}`, data),
}

export const locationApi = {
  getCountries: () => api.get('/location/countries'),
  getStates: (countryId) => api.get(`/location/countries/${countryId}/states`),
  getCities: (stateId) => api.get(`/location/states/${stateId}/cities`),
}

export const skillsApi = {
  getAll: () => api.get('/skills'),
  getById: (id) => api.get(`/skills/${id}`),
  create: (data) => api.post('/skills', data),
  update: (id, data) => api.put(`/skills/${id}`, data),
  delete: (id) => api.delete(`/skills/${id}`),
}

export const projectsApi = {
  getAll: () => api.get('/projects'),
  getFeatured: () => api.get('/projects/featured'),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
}

export const experienceApi = {
  getAll: () => api.get('/experience'),
  getById: (id) => api.get(`/experience/${id}`),
  create: (data) => api.post('/experience', data),
  update: (id, data) => api.put(`/experience/${id}`, data),
  delete: (id) => api.delete(`/experience/${id}`),
}

export const expertiseApi = {
  getAll: () => api.get('/expertise'),
  getById: (id) => api.get(`/expertise/${id}`),
  create: (data) => api.post('/expertise', data),
  update: (id, data) => api.put(`/expertise/${id}`, data),
  delete: (id) => api.delete(`/expertise/${id}`),
}

export const educationApi = {
  getAll: () => api.get('/education'),
  getById: (id) => api.get(`/education/${id}`),
  create: (data) => api.post('/education', data),
  update: (id, data) => api.put(`/education/${id}`, data),
  delete: (id) => api.delete(`/education/${id}`),
}

export const certificationApi = {
  getAll: () => api.get('/certifications'),
  getById: (id) => api.get(`/certifications/${id}`),
  create: (data) => api.post('/certifications', data),
  update: (id, data) => api.put(`/certifications/${id}`, data),
  delete: (id) => api.delete(`/certifications/${id}`),
}

export const contactApi = {
  getAll: () => api.get('/contact'),
  getById: (id) => api.get(`/contact/${id}`),
  getUnreadCount: () => api.get('/contact/unread-count'),
  markAsRead: (id) => api.patch(`/contact/${id}/read`),
  delete: (id) => api.delete(`/contact/${id}`),
}

export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
}

export const configApi = {
  getSessionTimeout: () => api.get('/config/session-timeout'),
  updateSessionTimeout: (minutes) => api.put('/config/session-timeout', { timeoutMinutes: minutes }),
}

export default api
