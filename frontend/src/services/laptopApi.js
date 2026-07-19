import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/laptops';

// Cấu hình axios nếu bạn đã có interceptor kẹp token, có thể import axios instance vào đây
export const laptopApi = {
  getAll: async () => {
    const res = await axios.get(BASE_URL);
    return res.data;
  },
  search: async (keyword) => {
    const res = await axios.get(`${BASE_URL}/search`, { params: { keyword } });
    return res.data;
  },
  getById: async (id) => {
    const res = await axios.get(`${BASE_URL}/${id}`);
    return res.data;
  },
  create: async (laptop) => {
    const res = await axios.post(BASE_URL, laptop);
    return res.data;
  },
  update: async (id, laptop) => {
    const res = await axios.put(`${BASE_URL}/${id}`, laptop);
    return res.data;
  },
  delete: async (id) => {
    const res = await axios.delete(`${BASE_URL}/${id}`);
    return res.data;
  }
};