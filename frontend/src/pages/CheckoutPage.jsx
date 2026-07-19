import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const CheckoutPage = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // Hook này để lấy dữ liệu ngầm được gửi đến

  // Kiểm tra xem có sản phẩm "Mua ngay" được gửi kèm hay không
  const directBuyItem = location.state?.directBuyItem;

  // LỰA CHỌN DANH SÁCH: 
  // Nếu là Mua ngay -> Chỉ hiển thị món đó. 
  // Nếu không -> Hiển thị toàn bộ giỏ hàng
  const checkoutItems = directBuyItem ? [directBuyItem] : cartItems;

  // Tính lại tổng tiền dựa trên danh sách đang hiển thị
  const checkoutTotal = checkoutItems.reduce((total, item) => total + (item.price * item.cartQuantity), 0);

  const [formData, setFormData] = useState({
    fullName: '', phone: '', email: '', address: '', paymentMethod: 'cod', notes: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Log ra để kiểm tra
    console.log("Đang đặt hàng với danh sách:", checkoutItems);
    console.log("Tổng tiền:", checkoutTotal);

    // Chuẩn bị dữ liệu theo đúng cấu trúc Entity ở Backend
    const orderData = {
      user: { id: user.id },
      totalAmount: checkoutTotal,
      shippingAddress: formData.address,
      phoneReceiver: formData.phone,
      notes: formData.notes,
      paymentMethod: formData.paymentMethod,
      // Chuyển đổi danh sách sản phẩm sang cấu trúc orderItems
      orderItems: checkoutItems.map(item => ({
        product: { id: item.id },
        quantity: item.cartQuantity,
        price: item.price
      }))
    };

    try {
      // GỬI LỆNH XUỐNG BACKEND
      const response = await axios.post('http://localhost:8080/api/orders', orderData);

      if (response.status === 200 || response.status === 201) {
        const createdOrder = response.data;

        // Nếu là thanh toán VNPay, gọi API lấy link và chuyển hướng trình duyệt
        if (formData.paymentMethod === 'vnpay') {
          try {
            const vnpayRes = await axios.get(`http://localhost:8080/api/vnpay/create-url?orderId=${createdOrder.id}&amount=${checkoutTotal}`);
            if (vnpayRes.data && vnpayRes.data.url) {
              // Chuyển hướng người dùng sang cổng VNPay
              window.location.href = vnpayRes.data.url;
              return; // Dừng hàm tại đây
            }
          } catch (vnpayError) {
            alert("Lỗi khi kết nối cổng thanh toán VNPay, vui lòng thử lại sau.");
            return;
          }
        }

        // Nếu không phải là "Mua ngay", thì mới xóa sạch giỏ hàng DB & Local
        if (!directBuyItem) {
          await clearCart();
        }
        navigate('/order-success', { state: { orderId: createdOrder.id } });
      }
    } catch (error) {
      alert("Có lỗi xảy ra khi đặt hàng: " + (error.response?.data?.message || error.message));
    }
  };

  // Đề phòng trường hợp khách vào thẳng link /checkout mà giỏ hàng trống và không mua ngay
  if (checkoutItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold mb-4">Không có sản phẩm nào để thanh toán</h2>
        <button onClick={() => navigate('/')} className="text-blue-600 underline">Về trang chủ</button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 text-center md:text-left">
          Thanh toán đơn hàng {directBuyItem && "(Mua ngay)"}
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* CỘT TRÁI: THÔNG TIN KHÁCH HÀNG (Giữ nguyên) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                Thông tin người nhận
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2"><label className="text-sm font-medium text-gray-700">Họ và tên *</label><input required name="fullName" value={formData.fullName} onChange={handleInputChange} type="text" placeholder="Nhập họ tên" className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" /></div>
                <div className="flex flex-col gap-2"><label className="text-sm font-medium text-gray-700">Số điện thoại *</label><input required name="phone" value={formData.phone} onChange={handleInputChange} type="tel" placeholder="Nhập số điện thoại" className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" /></div>
                <div className="md:col-span-2 flex flex-col gap-2"><label className="text-sm font-medium text-gray-700">Địa chỉ nhận hàng *</label><input required name="address" value={formData.address} onChange={handleInputChange} type="text" placeholder="Số nhà, tên đường, phường/xã..." className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" /></div>
                <div className="md:col-span-2 flex flex-col gap-2"><label className="text-sm font-medium text-gray-700">Ghi chú đơn hàng</label><textarea name="notes" value={formData.notes} onChange={handleInputChange} rows="3" placeholder="Yêu cầu đặc biệt (nếu có)" className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"></textarea></div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                Phương thức thanh toán
              </h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-blue-50 transition-colors"><input type="radio" name="paymentMethod" value="cod" checked={formData.paymentMethod === 'cod'} onChange={handleInputChange} className="w-4 h-4 text-blue-600" /><div><p className="font-bold text-gray-800">Thanh toán khi nhận hàng (COD)</p><p className="text-xs text-gray-500">Bạn sẽ thanh toán bằng tiền mặt khi shipper giao hàng đến.</p></div></label>
                <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-blue-50 transition-colors"><input type="radio" name="paymentMethod" value="vnpay" checked={formData.paymentMethod === 'vnpay'} onChange={handleInputChange} className="w-4 h-4 text-blue-600" /><div><p className="font-bold text-gray-800">Thanh toán trực tuyến (VNPay)</p><p className="text-xs text-gray-500">Chuyển hướng đến cổng thanh toán bảo mật VNPay.</p></div></label>
              </div>
            </div>
          </div>

          {/* CỘT PHẢI: TÓM TẮT ĐƠN HÀNG (Sử dụng checkoutItems và checkoutTotal) */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Đơn hàng của bạn</h2>
              <div className="max-h-60 overflow-y-auto mb-6 pr-2">
                {checkoutItems.map(item => (
                  <div key={item.id} className="flex gap-4 mb-4 pb-4 border-b border-gray-50 last:border-0">
                    <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-lg border border-gray-100" />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-800 line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500">Số lượng: {item.cartQuantity}</p>
                      <p className="text-sm font-bold text-blue-600 mt-1">{(item.price * item.cartQuantity).toLocaleString('vi-VN')} đ</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Tạm tính:</span>
                  <span>{checkoutTotal.toLocaleString('vi-VN')} đ</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Phí vận chuyển:</span>
                  <span className="text-green-600">Miễn phí</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <span className="text-lg font-bold">Tổng cộng:</span>
                  <span className="text-2xl font-extrabold text-red-600">{checkoutTotal.toLocaleString('vi-VN')} đ</span>
                </div>
              </div>

              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl mt-8 text-lg uppercase transition-all shadow-lg shadow-blue-200">
                Xác nhận thanh toán
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;