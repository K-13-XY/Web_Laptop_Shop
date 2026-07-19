import axios from 'axios';

const API_URL = 'http://localhost:8080/api/admin/users';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

export const fetchUsers = async (page = 0, size = 10, search = '', role = '', isLocked = '') => {
    let url = `${API_URL}?page=${page}&size=${size}`;
    if (search) url += `&search=${search}`;
    if (role) url += `&role=${role}`;
    if (isLocked !== '') url += `&isLocked=${isLocked}`;
    
    const response = await axios.get(url, getAuthHeaders());
    return response.data;
};

export const createUser = async (userData) => {
    const response = await axios.post(API_URL, userData, getAuthHeaders());
    return response.data;
};

export const updateUser = async (id, userData) => {
    const response = await axios.put(`${API_URL}/${id}`, userData, getAuthHeaders());
    return response.data;
};

export const toggleUserLock = async (id) => {
    const response = await axios.patch(`${API_URL}/${id}/lock`, {}, getAuthHeaders());
    return response.data;
};
