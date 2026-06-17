import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Patient APIs
export const patientAPI = {
  register: (data) => api.post('/patients/register', data),
  getAll: () => api.get('/patients'),
  getById: (id) => api.get(`/patients/${id}`),
  update: (id, data) => api.put(`/patients/${id}`, data)
}

// Doctor APIs
export const doctorAPI = {
  getAll: () => api.get('/doctors'),
  getById: (id) => api.get(`/doctors/${id}`),
  getBySpecialization: (specialization) => api.get(`/doctors/specialization/${specialization}`)
}

// Appointment APIs
export const appointmentAPI = {
  book: (data) => api.post('/appointments/book', data),
  getByPatient: (patientId) => api.get(`/appointments/patient/${patientId}`),
  getByDoctor: (doctorId) => api.get(`/appointments/doctor/${doctorId}`),
  getById: (id) => api.get(`/appointments/${id}`),
  updateStatus: (id, status) => api.put(`/appointments/${id}/status`, null, {
    params: { status }
  })
}

// Auth APIs
export const authAPI = {
  login: (data) => api.post('/auth/login', data)
}

export default api