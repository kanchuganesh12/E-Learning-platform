import api from './api';

export const getStats = async () => {
    return await api('/admin/stats');
};

export const getUsers = async () => {
    return await api('/admin/users');
};
