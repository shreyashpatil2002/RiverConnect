import api from './api';

const reportService = {
  createReport: async (formData) => {
    const response = await api.post('/reports', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getReports: async (params) => {
    const response = await api.get('/reports', { params });
    return response.data;
  },

  getReport: async (id) => {
    const response = await api.get(`/reports/${id}`);
    return response.data;
  },

  getMyReports: async () => {
    const response = await api.get('/reports/my-reports');
    return response.data;
  },

  getNearbyReports: async (lat, lng, distance = 10) => {
    const response = await api.get(`/reports/nearby/${lat}/${lng}/${distance}`);
    return response.data;
  },

  updateReport: async (id, data) => {
    const response = await api.put(`/reports/${id}`, data);
    return response.data;
  },

  deleteReport: async (id) => {
    const response = await api.delete(`/reports/${id}`);
    return response.data;
  },
};

export default reportService;
