import React from 'react';

const WarrantyPolicyPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 border border-gray-100">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-6 border-b pb-4">Chính sách bảo hành</h1>
          
          <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
            <p className="lead text-lg font-medium text-gray-800">
              LaptopShop cam kết mang đến những sản phẩm chất lượng tốt nhất cùng chính sách bảo hành ưu việt, giúp quý khách hoàn toàn yên tâm trong suốt quá trình sử dụng.
            </p>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">1. Thời gian bảo hành</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Laptop mới:</strong> Bảo hành chính hãng từ 12 đến 24 tháng tùy theo quy định của nhà sản xuất (Apple, Dell, Asus, HP, Lenovo...).</li>
              <li><strong>Laptop cũ/Like New:</strong> Bảo hành từ 6 đến 12 tháng tại hệ thống LaptopShop.</li>
              <li><strong>Linh kiện, phụ kiện:</strong> (Sạc, cáp, chuột, bàn phím) Bảo hành 3 đến 6 tháng 1 đổi 1.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">2. Điều kiện được bảo hành</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Sản phẩm còn trong thời hạn bảo hành (căn cứ vào tem bảo hành hoặc hóa đơn mua hàng/phiếu bảo hành điện tử).</li>
              <li>Sản phẩm gặp lỗi kỹ thuật phát sinh do nhà sản xuất.</li>
              <li>Tem bảo hành phải còn nguyên vẹn, không có dấu hiệu cạo sửa, rách rời hay chắp vá.</li>
              <li>Số Serial/IMEI trên máy phải trùng khớp với thông tin trên hệ thống.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">3. Các trường hợp TỪ CHỐI bảo hành</h2>
            <ul className="list-disc pl-6 space-y-2 text-red-600">
              <li>Sản phẩm hết hạn bảo hành.</li>
              <li>Máy bị rơi vỡ, móp méo, trầy xước mạnh do tác động vật lý.</li>
              <li>Sản phẩm bị vô nước, cháy nổ, côn trùng xâm nhập.</li>
              <li>Khách hàng tự ý tháo lắp, sửa chữa máy ở các cơ sở không được ủy quyền.</li>
              <li>Lỗi phần mềm, mất dữ liệu, hoặc virus do quá trình sử dụng của khách hàng.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">4. Quy trình bảo hành</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            
            <div className="bg-blue-50 p-4 rounded-lg mt-8 text-sm">
              <p className="font-semibold text-blue-800">Mọi thắc mắc về bảo hành, vui lòng liên hệ:</p>
              <p className="text-blue-700 mt-1">Hotline: <strong>1900 xxxx</strong> hoặc Email: <strong>support@laptopshop.vn</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WarrantyPolicyPage;
