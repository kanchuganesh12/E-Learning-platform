import api from './api';

export const login = async (username, password) => {
    const data = await api('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
    });

    if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        localStorage.setItem('username', username);
    }

    return {
        username,
        role: data.role === 'ROLE_ADMIN' ? 'admin' : 'student',
        token: data.token
    };
};

export const register = async (username, password) => {
    const data = await api('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
    });

    if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        localStorage.setItem('username', username);
    }

    return {
        username,
        role: data.role === 'ROLE_ADMIN' ? 'admin' : 'student',
        token: data.token
    };
};

export const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
};

export const getCurrentUser = () => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const username = localStorage.getItem('username');

    if (!token) return null;

    return {
        username,
        role: role === 'ROLE_ADMIN' ? 'admin' : 'student',
        token
    };
};
