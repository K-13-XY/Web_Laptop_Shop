import { useCart } from '../contexts/CartContext';
import { Link, useNavigate} from 'react-router-dom';

const CartPage = () => {
  const { cartItems, removeFromCart, getCartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Giỏ hàng của bạn đang trống</h2>
        <Link to="/" className="text-blue-600 hover:underline">Quay lại mua sắm ngay</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Giỏ hàng của bạn</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {cartItems.map(item => (
          <div key={item.id} className="flex items-center gap-4 p-4 border-b last:border-0">
            <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{item.name}</h3>
              <p className="text-sm text-gray-500">Số lượng: {item.cartQuantity}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-red-500">{(item.price * item.cartQuantity).toLocaleString('vi-VN')} đ</p>
              <button onClick={() => removeFromCart(item.id)} className="text-xs text-gray-400 hover:text-red-500 underline">Xóa</button>
            </div>
          </div>
        ))}
        <div className="p-6 bg-gray-50 flex justify-between items-center">
          <span className="text-xl font-bold">Tổng cộng:</span>
          <span className="text-2xl font-extrabold text-red-600">{getCartTotal().toLocaleString('vi-VN')} đ</span>
        </div>
      </div>
      <button 
        onClick={() => navigate('/checkout')}
        className="w-full mt-6 bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors"
      >
        TIẾN HÀNH THANH TOÁN
      </button>
    </div>
  );
};

export default CartPage;