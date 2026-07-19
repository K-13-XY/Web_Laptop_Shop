import axios from 'axios';

const API_URL = 'http://localhost:8080/api/admin/dashboard';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

export const fetchDashboardStats = async () => {
    const response = await axios.get(API_URL, getAuthHeaders());
    return response.data;
};
