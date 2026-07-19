import React from 'react';
import SearchBar from './SearchBar';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Header = ({ onSearch }) => {
  const { cartItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <div onClick={() => navigate('/')} className="text-2xl font-bold cursor-pointer flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <Link to="/">
            <span>LaptopShop</span>
          </Link>
        </div>

        {/* Khung chứa Thanh tìm kiếm */}
        <div className="hidden md:flex flex-1 max-w-xl mx-8">
          {/* Nhúng SearchBar vào đây và truyền tiếp hàm onSearch xuống cho nó */}
          <SearchBar onSearch={onSearch} />
        </div>

        {/* Cụm chức năng */}
        <div className="flex items-center gap-4">
          {/* KIỂM TRA TRẠNG THÁI ĐĂNG NHẬP */}
          {isAuthenticated ? (
            // Nếu đã đăng nhập: Hiển thị tên và nút Đăng xuất
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Xin chào, <strong>{user.fullName}</strong></span>
              
              <Link to="/order-history" className="text-sm font-semibold text-white hover:text-blue-200 transition-colors hidden md:block">
                Đơn hàng của tôi
              </Link>

              {/* NÚT DÀNH RIÊNG CHO ADMIN */}
              {user.role === 'ADMIN' && (
                <Link to="/admin" className="text-xs bg-amber-500 hover:bg-amber-600 px-3 py-1.5 rounded-lg transition-colors font-bold shadow-sm">
                  Trang Quản Trị
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="text-xs bg-blue-700 hover:bg-blue-800 px-3 py-1.5 rounded-lg transition-colors border border-blue-500"
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            // Nếu chưa đăng nhập: Hiển thị Đăng nhập / Đăng ký
            <>
              <Link to="/login" className="text-white hover:text-blue-200 font-semibold transition-colors">Đăng nhập</Link>
              <Link to="/register" className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-sm">Đăng ký</Link>
            </>
          )}

          <div className="h-6 w-px bg-blue-400 mx-2 hidden sm:block"></div>
          <Link to="/cart" className="flex items-center gap-2 text-white hover:text-blue-200 font-semibold transition-colors relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>Giỏ hàng</span>
            {/* Chấm đỏ lấy trực tiếp số lượng từ cartItems.length */}
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white rounded-full h-5 w-5 flex items-center justify-center font-bold shadow-md border border-white">
              {cartItems.length}
            </span>
          </Link>
        </div>

      </div>
    </header>
  );
};

export default Header;