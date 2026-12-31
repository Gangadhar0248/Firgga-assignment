import api from './api';

export const getGiftCards = () => api.get('/gift-cards');
export const getGiftCard = (id) => api.get(`/gift-cards/${id}`);
export const createGiftCard = (data) => api.post('/gift-cards', data);
export const updateGiftCard = (id, data) => api.put(`/gift-cards/${id}`, data);
export const deleteGiftCard = (id) => api.delete(`/gift-cards/${id}`);
export const markGiftCardAsUsed = (id) => api.patch(`/gift-cards/${id}/use`);
