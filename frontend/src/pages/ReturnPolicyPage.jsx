import React from 'react';

const ReturnPolicyPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 border border-gray-100">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-6 border-b pb-4">Chính sách đổi trả</h1>
          
          <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
            <p className="lead text-lg font-medium text-gray-800">
              Chính sách đổi trả được thiết lập nhằm bảo vệ tối đa quyền lợi của khách hàng khi mua sắm tại LaptopShop. Chúng tôi áp dụng quy định <strong>"1 đổi 1 trong 30 ngày đầu"</strong> cho các lỗi từ nhà sản xuất.
            </p>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">1. Điều kiện áp dụng đổi trả</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Thời gian: Trong vòng <strong>30 ngày</strong> kể từ ngày xuất hóa đơn.</li>
              <li>Tình trạng sản phẩm: Máy không bị trầy xước, móp méo, ố vàng, vỡ nứt.</li>
              <li>Phụ kiện đi kèm: Còn đầy đủ hộp (box), sạc, sách hướng dẫn và các quà tặng kèm theo (nếu có).</li>
              <li>Phải có hóa đơn mua hàng hoặc phiếu xuất kho trùng khớp với số Serial trên máy.</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">2. Quy định đổi sản phẩm</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Sản phẩm lỗi do Nhà sản xuất:</strong> Khách hàng được đổi sang một sản phẩm mới 100% cùng Model, cùng cấu hình hoàn toàn MIỄN PHÍ.</li>
              <li><strong>Sản phẩm không lỗi (Khách hàng đổi ý):</strong> Chúng tôi hỗ trợ thu lại máy với mức phí khấu hao từ 15% - 20% giá trị sản phẩm trên hóa đơn (Chỉ áp dụng với một số dòng máy cụ thể).</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">3. Quy định trả hàng & hoàn tiền</h2>
            <p>
              LaptopShop chỉ áp dụng hoàn tiền trong trường hợp sản phẩm gặp lỗi từ Nhà sản xuất mà cửa hàng không còn sản phẩm tương đương để đổi trả, hoặc thời gian bảo hành vượt quá 30 ngày mà chưa khắc phục được sự cố.
            </p>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">4. Quy trình tiếp nhận</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor.
            </p>
            
            <div className="bg-blue-50 p-4 rounded-lg mt-8 text-sm">
              <p className="font-semibold text-blue-800">Bạn cần hỗ trợ đổi trả?</p>
              <p className="text-blue-700 mt-1">Vui lòng mang máy đến chi nhánh gần nhất hoặc gọi số: <strong>1900 xxxx</strong>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnPolicyPage;
