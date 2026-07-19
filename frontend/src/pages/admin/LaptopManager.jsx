import React, { useState, useEffect } from 'react';
import { laptopApi } from '../../services/laptopApi';
import SearchFilterBar from '../../components/admin/laptops/SearchFilterBar';
import ProductTable from '../../components/admin/laptops/ProductTable';
import Pagination from '../../components/admin/laptops/Pagination';
import ProductFormModal from '../../components/admin/laptops/ProductFormModal';
import ConfirmDeleteModal from '../../components/admin/laptops/ConfirmDeleteModal';

const LaptopManager = () => {
  // States Quản lý Dữ liệu
  const [laptops, setLaptops] = useState([]);
  const [filteredLaptops, setFilteredLaptops] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState(null); // { type: 'success'|'error', text: '' }

  // States Bộ lọc & Phân trang
  const [searchTerm, setSearchTerm] = useState('');
  const [currentBrand, setCurrentBrand] = useState('Tất cả');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // Số sản phẩm trên 1 trang

  // States Modals
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedLaptop, setSelectedLaptop] = useState(null);

  // 1. Lấy dữ liệu lần đầu
  const fetchLaptops = async () => {
    setIsLoading(true);
    try {
      const data = await laptopApi.getAll();
      setLaptops(data);
    } catch (error) {
      showToast('Lỗi khi tải dữ liệu sản phẩm!', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLaptops();
  }, []);

  // 2. Logic Tìm kiếm & Lọc (Thực hiện Client-side để tối ưu tốc độ cho Admin)
  useEffect(() => {
    let result = [...laptops];

    if (searchTerm) {
      result = result.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
      // Nếu muốn dùng API search thay thế: gọi laptopApi.search(searchTerm)
    }
    
    if (currentBrand !== 'Tất cả') {
      result = result.filter(item => item.brand === currentBrand);
    }

    setFilteredLaptops(result);
    setCurrentPage(1); // Reset về trang 1 khi filter
  }, [laptops, searchTerm, currentBrand]);

  // 3. Logic Phân trang Client-side
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredLaptops.slice(indexOfFirstItem, indexOfLastItem);

  // 4. Các Handler tương tác API
  const handleSaveProduct = async (formData) => {
    try {
      if (selectedLaptop) {
        // Edit
        await laptopApi.update(selectedLaptop.id, formData);
        showToast('Cập nhật sản phẩm thành công!', 'success');
      } else {
        // Create
        await laptopApi.create(formData);
        showToast('Thêm sản phẩm mới thành công!', 'success');
      }
      setIsFormOpen(false);
      fetchLaptops(); // Reload danh sách
    } catch (error) {
      showToast('Có lỗi xảy ra, vui lòng thử lại!', 'error');
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await laptopApi.delete(id);
      showToast('Đã xóa sản phẩm thành công!', 'success');
      setIsDeleteOpen(false);
      fetchLaptops();
    } catch (error) {
      showToast('Lỗi khi xóa sản phẩm!', 'error');
    }
  };

  // Hàm Helper hiển thị thông báo
  const showToast = (text, type) => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3000); // Tự động ẩn sau 3s
  };

  // Mở modal thêm mới
  const openAddModal = () => {
    setSelectedLaptop(null);
    setIsFormOpen(true);
  };

  // Mở modal sửa
  const openEditModal = (laptop) => {
    setSelectedLaptop(laptop);
    setIsFormOpen(true);
  };

  // Mở modal xóa
  const openDeleteModal = (laptop) => {
    setSelectedLaptop(laptop);
    setIsDeleteOpen(true);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen relative">
      
      {/* Toast Notification Đơn giản */}
      {toastMessage && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-xl shadow-lg text-white font-medium animate-fade-in-down ${toastMessage.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
          {toastMessage.text}
        </div>
      )}

      {/* Header Page */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Quản lý Sản phẩm</h1>
          <p className="text-gray-500 mt-1">Danh sách laptop, tồn kho và thông tin cấu hình.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-md shadow-blue-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          Thêm Laptop mới
        </button>
      </div>

      {/* Thanh Tìm kiếm & Lọc */}
      <SearchFilterBar 
        onSearch={setSearchTerm} 
        onFilterBrand={setCurrentBrand} 
        currentBrand={currentBrand} 
      />

      {/* Bảng Dữ liệu */}
      <ProductTable 
        laptops={currentItems} 
        isLoading={isLoading}
        onEdit={openEditModal}
        onDelete={openDeleteModal}
      />

      {/* Phân trang */}
      <Pagination 
        totalItems={filteredLaptops.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      {/* Modals */}
      <ProductFormModal 
        isOpen={isFormOpen}
        initialData={selectedLaptop}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSaveProduct}
      />

      <ConfirmDeleteModal 
        isOpen={isDeleteOpen}
        laptop={selectedLaptop}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteProduct}
      />
    </div>
  );
};

export default LaptopManager;