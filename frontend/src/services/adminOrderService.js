import axios from 'axios';

const API_URL = 'http://localhost:8080/api/admin/orders';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

export const fetchOrders = async (page = 0, size = 10, phone = '', status = '', paymentStatus = '') => {
    let url = `${API_URL}?page=${page}&size=${size}`;
    if (phone) url += `&phone=${phone}`;
    if (status) url += `&status=${status}`;
    if (paymentStatus) url += `&paymentStatus=${paymentStatus}`;
    
    const response = await axios.get(url, getAuthHeaders());
    return response.data;
};

export const getOrderById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`, getAuthHeaders());
    return response.data;
};

export const createOrder = async (orderData) => {
    const response = await axios.post(API_URL, orderData, getAuthHeaders());
    return response.data;
};

export const updateOrder = async (id, orderData) => {
    const response = await axios.put(`${API_URL}/${id}`, orderData, getAuthHeaders());
    return response.data;
};
