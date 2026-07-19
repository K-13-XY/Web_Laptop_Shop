import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.id) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:8080/api/orders/user/${user.id}`);
      // Sắp xếp đơn hàng mới nhất lên đầu
      const sortedOrders = response.data.sort((a, b) => b.id - a.id);
      setOrders(sortedOrders);
    } catch (error) {
      console.error("Lỗi khi tải lịch sử đơn hàng:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold">Chờ duyệt</span>;
      case 'PROCESSING':
        return <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold">Đang xử lý</span>;
      case 'SHIPPED':
        return <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-bold">Đang giao hàng</span>;
      case 'DELIVERED':
        return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold">Đã giao</span>;
      case 'CANCELLED':
        return <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-bold">Đã hủy</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-bold">{status}</span>;
    }
  };

  if (loading) {
    return <div className="min-h-screen flex justify-center items-center">Đang tải lịch sử đơn hàng...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center md:text-left">Lịch sử đơn hàng của tôi</h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/2762/2762885.png" 
              alt="Empty Box" 
              className="w-32 h-32 mx-auto mb-4 opacity-50"
            />
            <h2 className="text-xl font-bold text-gray-700 mb-2">Bạn chưa có đơn hàng nào</h2>
            <p className="text-gray-500 mb-6">Hãy dạo quanh cửa hàng để tìm sản phẩm ưng ý nhé!</p>
            <button 
              onClick={() => navigate('/')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md"
            >
              Tiếp tục mua sắm
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex flex-col md:flex-row justify-between md:items-center gap-3">
                  <div>
                    <span className="text-sm text-gray-500">Mã đơn hàng: </span>
                    <span className="font-bold text-gray-800">#{order.id}</span>
                  </div>
                  <div>{getStatusBadge(order.status)}</div>
                </div>
                
                <div className="p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-gray-600">Ngày đặt: <span className="font-medium text-gray-800">{new Date(order.createdAt).toLocaleString('vi-VN')}</span></p>
                      <p className="text-sm text-gray-600">Sản phẩm: <span className="font-medium text-gray-800">{order.orderItems?.length || 0} sản phẩm</span></p>
                      <p className="text-sm text-gray-600">Tổng tiền: <span className="font-bold text-red-600">{order.totalAmount.toLocaleString('vi-VN')} đ</span></p>
                    </div>
                    
                    <button 
                      onClick={() => navigate(`/order-history/${order.id}`)}
                      className="w-full md:w-auto bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-2 px-6 border border-blue-200 rounded-lg transition-colors"
                    >
                      Theo dõi tiến độ
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
