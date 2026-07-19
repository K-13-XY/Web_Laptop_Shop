import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  // Nếu chưa đăng nhập
  if (!isAuthenticated) {
    // Chuyển hướng về trang Đăng nhập
    // Lưu lại vị trí cũ (state: { from: location }) để đăng nhập xong có thể tự động quay lại đây
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Nếu đã đăng nhập, cho phép hiển thị nội dung (children)
  return children;
};

export default ProtectedRoute;