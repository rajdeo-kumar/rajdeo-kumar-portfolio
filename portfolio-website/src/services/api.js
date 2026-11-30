import axios from 'axios'

const API_BASE = 'http://localhost:8080/api'

const api = axios.create({ baseURL: API_BASE })

export const portfolioApi = {
  getProfile: () => api.get('/profile'),
  getSkills: () => api.get('/skills'),
  getProjects: () => api.get('/projects'),
  getFeaturedProjects: () => api.get('/projects/featured'),
  getExperience: () => api.get('/experience'),
  getExpertise: () => api.get('/expertise'),
  getEducation: () => api.get('/education'),
  getCertifications: () => api.get('/certifications'),
  sendMessage: (data) => api.post('/contact', data),
}

export default api
