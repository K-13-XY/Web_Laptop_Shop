import React from 'react';

const InstallmentGuidePage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 border border-gray-100">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-6 border-b pb-4">Hướng dẫn mua trả góp</h1>
          
          <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
            <p className="lead text-lg font-medium text-gray-800">
              Sở hữu ngay chiếc Laptop mơ ước với hình thức trả góp linh hoạt tại LaptopShop. Thủ tục đơn giản, duyệt hồ sơ nhanh chóng trong 15 phút, hỗ trợ trả góp 0% lãi suất qua thẻ tín dụng.
            </p>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">1. Trả góp qua công ty tài chính (Home Credit, HD Saison, FE Credit)</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Điều kiện:</strong> Công dân Việt Nam từ đủ 20 - 60 tuổi.</li>
              <li><strong>Thủ tục:</strong> Chỉ cần mang theo Căn cước công dân (CCCD) gắn chip bản gốc.</li>
              <li><strong>Trả trước:</strong> Từ 10% đến 70% giá trị sản phẩm.</li>
              <li><strong>Kỳ hạn:</strong> 6, 9, 12 tháng tùy chọn theo khả năng tài chính.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">2. Trả góp 0% qua thẻ tín dụng (Visa/Mastercard/JCB)</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Điều kiện:</strong> Có thẻ tín dụng của 1 trong 25+ ngân hàng liên kết (Sacombank, Techcombank, VPBank, VIB...). Hạn mức thẻ phải lớn hơn giá trị sản phẩm thanh toán.</li>
              <li><strong>Thủ tục:</strong> Quẹt thẻ trực tiếp tại cửa hàng hoặc thanh toán Online qua cổng MPOS.</li>
              <li><strong>Phí chuyển đổi:</strong> Khách hàng thanh toán phí chuyển đổi trả góp (mức phí phụ thuộc vào từng ngân hàng và kỳ hạn).</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">3. Quy trình đăng ký trả góp Online</h2>
            <ol className="list-decimal pl-6 space-y-2 font-medium text-gray-700">
              <li>Bước 1: Chọn sản phẩm Laptop có hỗ trợ trả góp trên website.</li>
              <li>Bước 2: Chọn hình thức "Mua trả góp qua công ty tài chính" hoặc "Trả góp qua thẻ tín dụng".</li>
              <li>Bước 3: Điền đầy đủ thông tin cá nhân và nhấn "Gửi hồ sơ".</li>
              <li>Bước 4: Nhân viên tư vấn sẽ liên hệ lại xác nhận và hướng dẫn hoàn tất thủ tục.</li>
            </ol>
            
            <p className="mt-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
            
            <div className="bg-blue-50 p-4 rounded-lg mt-8 text-sm">
              <p className="font-semibold text-blue-800">Cần tư vấn thêm về gói vay?</p>
              <p className="text-blue-700 mt-1">Liên hệ chuyên viên tài chính: <strong>1900 xxxx (Nhánh 2)</strong>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstallmentGuidePage;
