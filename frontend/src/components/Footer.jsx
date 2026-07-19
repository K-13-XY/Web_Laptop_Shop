import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white pt-10 pb-6 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-700 pb-8">
        
        {/* Cột 1: Giới thiệu */}
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span>💻</span> LaptopShop
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Hệ thống bán lẻ laptop uy tín hàng đầu. Cam kết mang đến cho khách hàng những sản phẩm công nghệ chất lượng nhất với giá cả cạnh tranh.
          </p>
        </div>

        {/* Cột 2: Chính sách */}
        <div>
          <h3 className="text-lg font-bold mb-4">Chính sách & Hỗ trợ</h3>
          <ul className="text-gray-400 text-sm space-y-2 flex flex-col">
            <Link to="/chinh-sach-bao-hanh" className="hover:text-white transition-colors w-fit">Chính sách bảo hành</Link>
            <Link to="/chinh-sach-doi-tra" className="hover:text-white transition-colors w-fit">Chính sách đổi trả</Link>
            <Link to="/huong-dan-tra-gop" className="hover:text-white transition-colors w-fit">Hướng dẫn mua trả góp</Link>
            <Link to="/" className="hover:text-white transition-colors w-fit">Giao hàng & Thanh toán</Link>
          </ul>
        </div>

        {/* Cột 3: Liên hệ */}
        <div>
          <h3 className="text-lg font-bold mb-4">Thông tin liên hệ</h3>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>📍 Địa chỉ: Cầu Diễn, Bắc Từ Liêm, Hà Nội</li>
            <li>📞 Hotline: 1900 xxxx</li>
            <li>✉️ Email: support@laptopshop.vn</li>
          </ul>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="text-center text-gray-500 text-sm mt-6">
        &copy; {new Date().getFullYear()} LaptopShop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;