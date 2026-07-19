import { useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'; // Bổ sung Outlet
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';

// --- Các Component Dùng Chung & Khách Hàng ---
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import OrderDetailPage from './pages/OrderDetailPage';
import WarrantyPolicyPage from './pages/WarrantyPolicyPage';
import ReturnPolicyPage from './pages/ReturnPolicyPage';
import InstallmentGuidePage from './pages/InstallmentGuidePage';
import VNPayReturnPage from './pages/VNPayReturnPage';

// --- Các Component dành riêng cho Admin ---
import AdminRoute from './routes/AdminRoute';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import LaptopManager from './pages/admin/LaptopManager';
import UserManager from './pages/admin/UserManager';
import OrderManager from './pages/admin/OrderManager';

function App() {
  const [globalSearchKeyword, setGlobalSearchKeyword] = useState('');

  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            
            {/* ========================================================= */}
            {/* LUỒNG 1: GIAO DIỆN KHÁCH HÀNG (Có Header và Footer)       */}
            {/* ========================================================= */}
            <Route path="/" element={
              <div className="flex flex-col min-h-screen">
                <Header onSearch={setGlobalSearchKeyword} />
                <main className="flex-grow">
                  {/* Outlet ở đây sẽ vẽ các trang HomePage, CartPage... ra màn hình */}
                  <Outlet /> 
                </main>
                <Footer />
              </div>
            }>
              {/* Các trang con thuộc luồng Khách hàng */}
              <Route index element={<HomePage searchKeyword={globalSearchKeyword} onClearSearch={() => setGlobalSearchKeyword('')} />} />
              <Route path="product/:id" element={<ProductDetailPage />} />
              
              {/* Các trang Public */}
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              
              {/* Các trang tĩnh (Policies & Guides) */}
              <Route path="chinh-sach-bao-hanh" element={<WarrantyPolicyPage />} />
              <Route path="chinh-sach-doi-tra" element={<ReturnPolicyPage />} />
              <Route path="huong-dan-tra-gop" element={<InstallmentGuidePage />} />
              
              <Route path="vnpay-return" element={<VNPayReturnPage />} />
              
              {/* Các trang cần đăng nhập của Khách hàng */}
              <Route path="cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
              <Route path="checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
              <Route path="order-success" element={<ProtectedRoute><OrderSuccessPage /></ProtectedRoute>} />
              <Route path="order-history" element={<ProtectedRoute><OrderHistoryPage /></ProtectedRoute>} />
              <Route path="order-history/:id" element={<ProtectedRoute><OrderDetailPage /></ProtectedRoute>} />
            </Route>

            {/* ========================================================= */}
            {/* LUỒNG 2: GIAO DIỆN ADMIN (Sử dụng AdminLayout riêng biệt) */}
            {/* ========================================================= */}
            <Route path="/admin" element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }>
              {/* Các trang con thuộc luồng Admin. Đường dẫn thực tế sẽ là: /admin, /admin/laptops,... */}
              <Route index element={<AdminDashboard />} /> 
              <Route path="laptops" element={<LaptopManager />} />
              <Route path="users" element={<UserManager />} />
              <Route path="orders" element={<OrderManager />} />
            </Route>

          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;