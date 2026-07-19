import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:8080/api/orders/${id}`);
      setOrder(response.data);
    } catch (error) {
      console.error("Lỗi khi tải chi tiết đơn hàng:", error);
      setError('Không thể tải dữ liệu đơn hàng. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  const getStepStatus = (stepIndex) => {
    if (!order) return 'upcoming';
    
    // Nếu đơn hàng bị hủy, tất cả các mốc sau mốc 1 đều tắt
    if (order.status === 'CANCELLED') {
      return stepIndex === 0 ? 'cancelled' : 'upcoming';
    }

    const statuses = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED'];
    const currentIndex = statuses.indexOf(order.status);
    
    if (currentIndex === -1) return 'upcoming'; // Trạng thái không hợp lệ
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'upcoming';
  };

  if (loading) {
    return <div className="min-h-screen flex justify-center items-center">Đang tải tiến độ đơn hàng...</div>;
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center gap-4 bg-gray-50">
        <p className="text-red-500 font-medium">{error || 'Không tìm thấy đơn hàng'}</p>
        <button onClick={() => navigate('/order-history')} className="text-blue-600 underline">Quay lại lịch sử mua hàng</button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-4xl">
        <button 
          onClick={() => navigate('/order-history')}
          className="mb-6 flex items-center text-gray-500 hover:text-blue-600 transition-colors font-medium"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Quay lại danh sách
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center md:text-left">Chi tiết đơn hàng #{order.id}</h1>

        {/* TRACKING TIMELINE BAR */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
          <h2 className="text-xl font-bold mb-8 text-gray-800 text-center">Tiến độ giao hàng</h2>
          
          <div className="relative max-w-2xl mx-auto">
            {/* Đường line kết nối nền xám */}
            <div className="absolute top-5 left-0 w-full h-1 bg-gray-200 rounded"></div>
            
            {/* Đường line kết nối màu xanh (dựa trên trạng thái hiện tại) */}
            <div 
              className={`absolute top-5 left-0 h-1 rounded transition-all duration-500 ${order.status === 'CANCELLED' ? 'bg-red-500' : 'bg-blue-600'}`}
              style={{
                width: order.status === 'PENDING' ? '0%' :
                       order.status === 'PROCESSING' ? '33.33%' :
                       order.status === 'SHIPPED' ? '66.66%' :
                       order.status === 'DELIVERED' ? '100%' : '0%'
              }}
            ></div>

            {/* Các điểm mốc */}
            <div className="relative flex justify-between z-10">
              {/* Mốc 1: Đặt hàng */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white mb-2 transition-colors duration-500 ${order.status === 'CANCELLED' ? 'bg-red-500 shadow-md' : getStepStatus(0) !== 'upcoming' ? 'bg-blue-600 shadow-md' : 'bg-gray-300'}`}>
                  {getStepStatus(0) === 'completed' ? '✓' : '1'}
                </div>
                <span className="text-xs md:text-sm font-medium text-gray-700 text-center max-w-[80px]">Đặt hàng thành công</span>
              </div>

              {/* Mốc 2: Xử lý */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white mb-2 transition-colors duration-500 ${getStepStatus(1) !== 'upcoming' ? 'bg-blue-600 shadow-md' : 'bg-gray-300'}`}>
                  {getStepStatus(1) === 'completed' ? '✓' : '2'}
                </div>
                <span className="text-xs md:text-sm font-medium text-gray-700 text-center max-w-[80px]">Đang xử lý</span>
              </div>

              {/* Mốc 3: Giao hàng */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white mb-2 transition-colors duration-500 ${getStepStatus(2) !== 'upcoming' ? 'bg-blue-600 shadow-md' : 'bg-gray-300'}`}>
                  {getStepStatus(2) === 'completed' ? '✓' : '3'}
                </div>
                <span className="text-xs md:text-sm font-medium text-gray-700 text-center max-w-[80px]">Đang giao hàng</span>
              </div>

              {/* Mốc 4: Hoàn thành */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white mb-2 transition-colors duration-500 ${getStepStatus(3) !== 'upcoming' ? 'bg-green-500 shadow-md' : 'bg-gray-300'}`}>
                  {getStepStatus(3) === 'current' ? '✓' : '4'}
                </div>
                <span className="text-xs md:text-sm font-medium text-gray-700 text-center max-w-[80px]">Đã giao thành công</span>
              </div>
            </div>
          </div>
          
          {order.status === 'CANCELLED' && (
            <div className="mt-8 text-center bg-red-50 py-3 rounded-lg border border-red-100">
              <p className="text-red-600 font-bold">Đơn hàng này đã bị hủy.</p>
            </div>
          )}
        </div>

        {/* ORDER DETAILS KHÁCH HÀNG */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 md:col-span-2">
            <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Danh sách sản phẩm</h3>
            <div className="space-y-4">
              {order.orderItems?.map(item => (
                <div key={item.id} className="flex items-center gap-4 py-2 border-b border-gray-50 last:border-0">
                  <img src={item.product?.imageUrl} alt={item.product?.name} className="w-16 h-16 object-cover rounded-lg border border-gray-100" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 line-clamp-2">{item.product?.name}</p>
                    <p className="text-sm text-gray-500">Số lượng: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-600">{(item.price * item.quantity).toLocaleString('vi-VN')} đ</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Thông tin nhận hàng</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p><span className="font-medium text-gray-700">Người nhận:</span> {order.user?.username || 'Khách hàng'}</p>
                <p><span className="font-medium text-gray-700">Số điện thoại:</span> {order.phoneReceiver}</p>
                <p><span className="font-medium text-gray-700">Địa chỉ:</span> {order.shippingAddress}</p>
                {order.notes && <p><span className="font-medium text-gray-700">Ghi chú:</span> {order.notes}</p>}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Thanh toán</h3>
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <p className="flex justify-between">
                  <span>Phương thức:</span> 
                  <span className="font-medium text-gray-800">{order.paymentMethod === 'cod' ? 'Thanh toán tiền mặt' : 'Chuyển khoản'}</span>
                </p>
                <p className="flex justify-between">
                  <span>Trạng thái TT:</span> 
                  <span className={`font-bold ${order.paymentStatus === 'PAID' ? 'text-green-600' : 'text-orange-500'}`}>
                    {order.paymentStatus === 'PAID' ? 'Đã thanh toán' : 'Chưa thanh toán'}
                  </span>
                </p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                <span className="font-bold text-gray-800">Tổng cộng:</span>
                <span className="text-2xl font-black text-red-600">{order.totalAmount.toLocaleString('vi-VN')} đ</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderDetailPage;
