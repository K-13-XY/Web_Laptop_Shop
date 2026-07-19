import { Link, useLocation, useNavigate } from 'react-router-dom';

const OrderSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Lấy mã đơn hàng thật được truyền từ trang Checkout. Nếu không có thì fallback ra số ngẫu nhiên
  const orderId = location.state?.orderId;
  const orderNumber = orderId || Math.floor(Math.random() * 900000) + 100000;

  const handleTrackOrder = () => {
    if (orderId) {
      navigate(`/order-history/${orderId}`);
    } else {
      navigate('/order-history');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center border border-gray-100">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Đặt hàng thành công!</h1>
        <p className="text-gray-500 mb-8">
          Cảm ơn bạn đã tin tưởng. Đơn hàng <span className="font-bold text-gray-800">#{orderNumber}</span> của bạn đang được xử lý và sẽ sớm được giao đến.
        </p>
        <div className="space-y-4">
          <Link to="/" className="block w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors">
            Tiếp tục mua sắm
          </Link>
          <button onClick={handleTrackOrder} className="block w-full text-blue-600 font-semibold py-2 hover:underline">
            Theo dõi đơn hàng
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;