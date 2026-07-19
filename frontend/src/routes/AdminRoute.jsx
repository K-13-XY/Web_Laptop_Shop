import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AdminRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  // 1. Nếu chưa đăng nhập -> Đuổi về trang Login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 2. Nếu đã đăng nhập nhưng KHÔNG PHẢI quyền ADMIN -> Đuổi về trang chủ
  if (user?.role !== 'ADMIN') {
    return <Navigate to="/" replace />;
  }

  // 3. Nếu đúng là ADMIN -> Cho phép hiển thị giao diện bên trong
  return children;
};

export default AdminRoute;