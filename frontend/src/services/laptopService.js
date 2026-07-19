import axios from "axios";

// port backend
const API_URL = 'http://localhost:8080/api/laptops';

export const getAllLaptops = async () => {
    try{
        const response = await axios.get(API_URL);
        return response.data;
    }
    catch(error){
        console.error("Lỗi khi lấy danh sách laptop: ", error);
        throw error;   // Ném lỗi ra để giao diện bắt đc và báo ng dùng
        
    }
};

// api tìm kiếm theo từ khóa
export const searchLaptops = async (keyword) => {
    try{
        const response = await axios.get(`${API_URL}/search?keyword=${keyword}`);
        return response.data;
    }
    catch(error){
        console.error("Lỗi khi tìm kiếm laptop: ", error);
        throw error;
    }
};

// hàm lấy chi tiết sản phẩm theo ID
export const getLaptopById = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
    }
    catch (error){
        console.error(`Lỗi khi lấy chi tiết sản phẩm theo ID ${id}:`, error);
        throw error;
    }
};