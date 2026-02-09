import api from './api';

export const policyService = {
    // Create Policy
    create: async (policyData) => {
        const response = await api.post('/policies', policyData);
        return response.data;
    },

    // Get All Policies
    getAll: async () => {
        const response = await api.get('/policies');
        return response.data;
    },

    // Get Single Policy
    getById: async (id) => {
        const response = await api.get(`/policies/${id}`);
        return response.data;
    },

    // Update Policy
    update: async (id, policyData) => {
        const response = await api.put(`/policies/${id}`, policyData);
        return response.data;
    },

    // Delete Policy
    delete: async (id) => {
        const response = await api.delete(`/policies/${id}`);
        return response.data;
    }
};
