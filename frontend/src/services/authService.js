import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

// Hàm gọi API Đăng nhập
export const loginAPI = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, { email, password });
    return response.data; // Trả về { token: "...", user: {...} }
  } catch (error) {
    throw error.response?.data || "Đăng nhập thất bại";
  }
};

// Hàm gọi API Đăng ký
export const registerAPI = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/users`, userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || "Đăng ký thất bại";
  }
};