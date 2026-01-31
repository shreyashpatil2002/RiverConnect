import api from './api';

const taskService = {
  getMyTasks: async (status) => {
    const response = await api.get('/tasks/my-tasks', { params: { status } });
    return response.data;
  },

  getTasks: async (params) => {
    const response = await api.get('/tasks', { params });
    return response.data;
  },

  getTask: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  acceptTask: async (id) => {
    const response = await api.put(`/tasks/${id}/accept`);
    return response.data;
  },

  rejectTask: async (id, reason) => {
    const response = await api.put(`/tasks/${id}/reject`, { reason });
    return response.data;
  },

  updateProgress: async (id, message) => {
    const response = await api.put(`/tasks/${id}/progress`, { message });
    return response.data;
  },

  completeTask: async (id, formData) => {
    const response = await api.put(`/tasks/${id}/complete`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

export default taskService;
