import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import axios from 'axios';

const VNPayReturnPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [status, setStatus] = useState('processing'); // 'processing', 'success', 'error'
  const [orderId, setOrderId] = useState(null);
  
  // Dùng ref để đảm bảo useEffect chỉ chạy đúng 1 lần
  const processed = useRef(false);

  useEffect(() => {
    if (processed.current) return;
    processed.current = true;

    // Đọc các tham số từ URL do VNPay trả về
    const responseCode = searchParams.get('vnp_ResponseCode');
    const orderInfo = searchParams.get('vnp_OrderInfo'); // "Thanh toan don hang:123"

    if (orderInfo && orderInfo.includes(':')) {
      const id = orderInfo.split(':')[1];
      setOrderId(id);
    }

    const verifyAndComplete = async () => {
      if (responseCode === '00') {
        try {
          // Gọi về backend để xác thực chữ ký và cập nhật DB (do localhost không nhận được Webhook)
          await axios.get(`http://localhost:8080/api/vnpay/ipn${window.location.search}`);
          
          setStatus('success');
          // Thanh toán thành công, có thể xóa giỏ hàng ở đây
          clearCart();
        } catch (error) {
          console.error("Lỗi xác thực VNPay:", error);
          setStatus('error');
        }
      } else {
        setStatus('error');
      }
    };

    verifyAndComplete();
  }, [searchParams, clearCart]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center border border-gray-100">
        
        {status === 'processing' && (
          <div>
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-6"></div>
            <h1 className="text-2xl font-bold text-gray-800">Đang xử lý kết quả...</h1>
            <p className="text-gray-500 mt-2">Vui lòng không đóng trình duyệt lúc này.</p>
          </div>
        )}

        {status === 'success' && (
          <div>
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Thanh toán thành công!</h1>
            <p className="text-gray-500 mb-8">
              Giao dịch qua VNPay đã hoàn tất. Đơn hàng <span className="font-bold text-gray-800">#{orderId}</span> của bạn đang được xử lý.
            </p>
            <div className="space-y-4">
              <Link to="/" className="block w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors">
                Tiếp tục mua sắm
              </Link>
              <button 
                onClick={() => navigate(`/order-history/${orderId}`)} 
                className="block w-full text-blue-600 font-semibold py-2 hover:underline"
              >
                Theo dõi đơn hàng
              </button>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div>
            <div className="w-24 h-24 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Thanh toán thất bại</h1>
            <p className="text-gray-500 mb-8">
              Giao dịch đã bị hủy hoặc xảy ra lỗi trong quá trình thanh toán. Vui lòng thử lại sau.
            </p>
            <div className="space-y-4">
              <button 
                onClick={() => navigate(`/order-history/${orderId}`)} 
                className="block w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition-colors"
              >
                Xem lại đơn hàng
              </button>
              <Link to="/" className="block w-full text-gray-600 font-semibold py-2 hover:underline">
                Về trang chủ
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default VNPayReturnPage;
