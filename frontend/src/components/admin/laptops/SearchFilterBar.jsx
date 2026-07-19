import React from 'react';

const SearchFilterBar = ({ onSearch, onFilterBrand, currentBrand }) => {
  const brands = ['Tất cả', 'Apple', 'Dell', 'Asus', 'Lenovo', 'HP', 'Acer', 'MSI'];

  return (
    <div className="flex flex-col md:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm gap-4 mb-6">
      {/* Tìm kiếm */}
      <div className="relative w-full md:w-1/3">
        <input
          type="text"
          placeholder="Tìm kiếm theo tên laptop..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </div>

      {/* Lọc theo hãng */}
      <div className="flex items-center gap-2 w-full md:w-auto">
        <span className="text-sm font-medium text-gray-600">Hãng:</span>
        <select
          value={currentBrand}
          onChange={(e) => onFilterBrand(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
        >
          {brands.map((brand) => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SearchFilterBar;