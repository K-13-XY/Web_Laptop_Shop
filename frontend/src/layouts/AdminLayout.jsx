import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AdminLayout = () => {
  const { logout } = useAuth();

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Cột bên trái: Thanh điều hướng (Sidebar) */}
      <aside className="w-64 bg-slate-800 text-white flex flex-col">
        <div className="p-5 text-xl font-bold border-b border-slate-700 text-center uppercase tracking-wider">
          Admin Panel
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/admin" className="block p-3 rounded-lg hover:bg-slate-700 transition-colors">Tổng quan</Link>
          <Link to="/admin/laptops" className="block p-3 rounded-lg hover:bg-slate-700 transition-colors">Quản lý Sản phẩm</Link>
          <Link to="/admin/orders" className="block p-3 rounded-lg hover:bg-slate-700 transition-colors">Quản lý Đơn hàng</Link>
          <Link to="/admin/users" className="block p-3 rounded-lg hover:bg-slate-700 transition-colors">Quản lý Người dùng</Link>
        </nav>
        <div className="p-4 border-t border-slate-700">
          <button onClick={logout} className="w-full bg-red-500 hover:bg-red-600 p-2 rounded text-white font-bold transition-colors">
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Cột bên phải: Khu vực nội dung thay đổi (Outlet) */}
      <main className="flex-1 overflow-y-auto">
        <Outlet /> 
      </main>
    </div>
  );
};

export default AdminLayout;