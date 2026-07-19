import React, { useState, useEffect } from 'react';

const ProductFormModal = ({ isOpen, initialData, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '', brand: '', price: '', description: '',
    cpu: '', ram: '', storage: '', imageUrl: '', quantity: ''
  });

  // Đồng bộ dữ liệu khi mở form (Sửa hoặc Thêm mới)
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: '', brand: '', price: '', description: '',
        cpu: '', ram: '', storage: '', imageUrl: '', quantity: ''
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm px-4">
      <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl animate-fade-in-up">
        
        {/* Header Modal */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800">
            {initialData ? 'Chỉnh sửa sản phẩm' : 'Thêm Laptop mới'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:bg-gray-100 p-2 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        {/* Body Modal (Cuộn được) */}
        <div className="p-6 overflow-y-auto flex-1">
          <form id="productForm" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Tên sản phẩm (Full width) */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Tên sản phẩm *</label>
              <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="VD: MacBook Air M1" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hãng (Brand) *</label>
              <input required type="text" name="brand" value={formData.brand} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="VD: Apple, Dell..." />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Giá bán (VNĐ) *</label>
              <input required type="number" name="price" min="0" value={formData.price} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="VD: 18500000" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CPU</label>
              <input type="text" name="cpu" value={formData.cpu} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="VD: Apple M1" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">RAM</label>
              <input type="text" name="ram" value={formData.ram} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="VD: 8GB" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ổ cứng (Storage)</label>
              <input type="text" name="storage" value={formData.storage} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="VD: 256GB SSD" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Số lượng tồn kho *</label>
              <input required type="number" name="quantity" min="0" value={formData.quantity} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="VD: 50" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">URL Hình ảnh</label>
              <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="https://..." />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả chi tiết</label>
              <textarea name="description" rows="4" value={formData.description} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Mô tả về sản phẩm..."></textarea>
            </div>

          </form>
        </div>

        {/* Footer Modal */}
        <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 rounded-b-2xl">
          <button onClick={onClose} type="button" className="px-6 py-2 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors">
            Hủy
          </button>
          <button type="submit" form="productForm" className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-200">
            {initialData ? 'Cập nhật' : 'Thêm sản phẩm'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductFormModal;