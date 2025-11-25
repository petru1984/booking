import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),
  
  register: (userData: any) =>
    api.post('/auth/register', userData),
  
  getProfile: () =>
    api.get('/auth/profile'),
};

// Companies API
export const companiesAPI = {
  createCompany: (data: any) =>
    api.post('/companies', data),
  
  getMyCompanies: () =>
    api.get('/companies/my-companies'),
  
  updateCompany: (id: number, data: any) =>
    api.put(`/companies/${id}`, data),
  
  deleteCompany: (id: number) =>
    api.delete(`/companies/${id}`),
  
  // Categories
  createCategory: (data: any) =>
    api.post('/companies/categories', data),
  
  getAllCategories: () =>
    api.get('/companies/categories/all'),
  
  // Services
  createService: (data: any) =>
    api.post('/companies/services', data),
  
  getCompanyServices: (companyId: number) =>
    api.get(`/companies/services/company/${companyId}`),
  
  // Specialists
  createSpecialist: (data: any) =>
    api.post('/companies/specialists', data),
  
  getCompanySpecialists: (companyId: number) =>
    api.get(`/companies/specialists/company/${companyId}`),
  
  // Working Hours
  setWorkingHours: (specialistId: number, data: any[]) =>
    api.post(`/companies/specialists/${specialistId}/working-hours`, data),
};

// Appointments API
export const appointmentsAPI = {
  createAppointment: (data: any) =>
    api.post('/appointments', data),
  
  getMyAppointments: () =>
    api.get('/appointments/my-appointments'),
  
  getProviderAppointments: () =>
    api.get('/appointments/provider/appointments'),
  
  getAvailableSlots: (specialistId: number, date: string) =>
    api.get(`/appointments/available-slots/${specialistId}?date=${date}`),
  
  updateAppointmentStatus: (id: number, status: string) =>
    api.put(`/appointments/${id}/status`, { status }),
  
  cancelAppointment: (id: number) =>
    api.delete(`/appointments/${id}`),
};

// Payments API
export const paymentsAPI = {
  createPayment: (data: any) =>
    api.post('/payments', data),
  
  processPayment: (appointmentId: number) =>
    api.post(`/payments/${appointmentId}/process`),
  
  getPaymentStatus: (paymentId: number) =>
    api.get(`/payments/${paymentId}`),
};

export default api;