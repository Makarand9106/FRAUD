import api from './api';

export const getAlerts = async () => {
    const response = await api.get('/fraud/alerts');
    return response.data;
};

export const resolveAlert = async (id, status, notes) => {
    const response = await api.patch(`/fraud/alerts/${id}/resolve`, { status, notes });
    return response.data;
};
