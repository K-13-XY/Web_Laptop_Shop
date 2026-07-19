import React from 'react';

const ProductTable = ({ laptops, onEdit, onDelete, isLoading }) => {
  if (isLoading) {
    return <div className="text-center py-10 text-gray-500">Đang tải dữ liệu...</div>;
  }

  if (laptops.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
        <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">Không có dữ liệu</h3>
        <p className="mt-1 text-sm text-gray-500">Thử thay đổi bộ lọc hoặc thêm sản phẩm mới.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-100">
            <th className="p-4 font-semibold w-16">ID</th>
            <th className="p-4 font-semibold">Sản phẩm</th>
            <th className="p-4 font-semibold">Cấu hình cơ bản</th>
            <th className="p-4 font-semibold text-right">Giá bán</th>
            <th className="p-4 font-semibold text-center">Tồn kho</th>
            <th className="p-4 font-semibold text-center w-28">Thao tác</th>
          </tr>
        </thead>
        <tbody className="text-sm text-gray-700 divide-y divide-gray-50">
          {laptops.map((laptop) => (
            <tr key={laptop.id} className="hover:bg-blue-50/50 transition-colors">
              <td className="p-4 text-gray-500">#{laptop.id}</td>
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <img 
                    src={laptop.imageUrl || 'https://via.placeholder.com/150'} 
                    alt={laptop.name} 
                    className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                  />
                  <div>
                    <p className="font-bold text-gray-800 line-clamp-1">{laptop.name}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-600 rounded">
                      {laptop.brand}
                    </span>
                  </div>
                </div>
              </td>
              <td className="p-4">
                <p className="line-clamp-1"><span className="font-medium">CPU:</span> {laptop.cpu}</p>
                <p className="line-clamp-1 text-xs text-gray-500 mt-1">{laptop.ram} | {laptop.storage}</p>
              </td>
              <td className="p-4 text-right font-bold text-blue-600">
                {laptop.price.toLocaleString('vi-VN')} đ
              </td>
              <td className="p-4 text-center">
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${laptop.quantity > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {laptop.quantity > 0 ? laptop.quantity : 'Hết hàng'}
                </span>
              </td>
              <td className="p-4 text-center">
                <div className="flex justify-center gap-2">
                  <button onClick={() => onEdit(laptop)} className="p-1.5 text-amber-500 hover:bg-amber-50 rounded-lg transition-colors" title="Sửa">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                  </button>
                  <button onClick={() => onDelete(laptop)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Xóa">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;