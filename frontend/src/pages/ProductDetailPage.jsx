import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate} from 'react-router-dom';
import { getLaptopById } from '../services/laptopService';
import { useCart } from '../contexts/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [laptop, setLaptop] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  // State quản lý số lượng khách muốn mua
  const [buyQuantity, setBuyQuantity] = useState(1);

  useEffect(() => {
    const fetchLaptopDetail = async () => {
      try {
        setLoading(true);
        const data = await getLaptopById(id);
        setLaptop(data);
        // Reset số lượng về 1 mỗi khi đổi sản phẩm
        setBuyQuantity(1);
      } catch (error) {
        console.log("Không tìm thấy sản phẩm");
      } finally {
        setLoading(false);
      }
    };
    fetchLaptopDetail();
  }, [id]);

  // Hàm xử lý Tăng/Giảm số lượng
  const handleDecrease = () => {
    if (buyQuantity > 1) setBuyQuantity(prev => prev - 1);
  };

  const handleIncrease = () => {
    if (buyQuantity < laptop.quantity) setBuyQuantity(prev => prev + 1);
  };

  const handleAddToCart = () => {
    addToCart(laptop, buyQuantity); // Ném dữ liệu vào kho chung
    navigate('/cart');
  };

  const handleBuyNow = () => {
    // Truyền trực tiếp sản phẩm và số lượng sang trang checkout thông qua 'state'
    navigate('/checkout', { 
      state: { 
        directBuyItem: { ...laptop, cartQuantity: buyQuantity } 
      } 
    });
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
    </div>
  );

  if (!laptop) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <span className="text-6xl mb-4">😢</span>
      <h2 className="text-2xl font-bold text-gray-800">Sản phẩm không tồn tại!</h2>
      <Link to="/" className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
        Quay lại trang chủ
      </Link>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen pb-12 pt-6">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        
        {/* Thanh Breadcrumb (Đường dẫn) */}
        <nav className="flex items-center text-sm text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-blue-600 transition-colors">Trang chủ</Link>
          <span>/</span>
          <Link to="/" className="hover:text-blue-600 transition-colors">Laptop</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium truncate">{laptop.brand}</span>
        </nav>

        {/* KHỐI THÔNG TIN CHÍNH (Chiếm nửa trên) */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8 mb-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
            
            {/* CỘT TRÁI: Hình ảnh */}
            <div className="md:col-span-5 lg:col-span-6 flex items-center justify-center">
              <img 
                src={laptop.imageUrl} 
                alt={laptop.name} 
                className="w-full max-w-md object-cover rounded-xl transition-transform hover:scale-105 duration-500"
              />
            </div>

            {/* CỘT PHẢI: Giá, Cấu hình, Đặt mua */}
            <div className="md:col-span-7 lg:col-span-6 flex flex-col">
              
              {/* Tên & Hãng */}
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                  {laptop.brand}
                </span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                {laptop.name}
              </h1>

              {/* Giá tiền */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <span className="text-3xl lg:text-4xl font-extrabold text-red-600">
                  {laptop.price.toLocaleString('vi-VN')} đ
                </span>
                <span className="text-sm text-gray-500 ml-3 line-through">
                  {(laptop.price * 1.1).toLocaleString('vi-VN')} đ
                </span>
              </div>

              {/* Bảng cấu hình tóm tắt */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-3">Cấu hình nổi bật</h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-center gap-3">
                    <span className="w-6 text-center">💻</span> 
                    <span><strong>CPU:</strong> {laptop.cpu}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-6 text-center">🧠</span> 
                    <span><strong>RAM:</strong> {laptop.ram}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-6 text-center">💾</span> 
                    <span><strong>Ổ cứng:</strong> {laptop.storage}</span>
                  </li>
                </ul>
              </div>

              {/* Tình trạng kho & Chọn số lượng */}
              <div className="flex items-center gap-6 mb-8">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-700 mb-2">Số lượng:</span>
                  <div className="flex items-center border border-gray-300 rounded-lg w-fit overflow-hidden bg-white">
                    <button 
                      onClick={handleDecrease}
                      disabled={buyQuantity <= 1}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      -
                    </button>
                    <input 
                      type="text" 
                      value={buyQuantity} 
                      readOnly 
                      className="w-12 text-center text-gray-900 font-semibold focus:outline-none"
                    />
                    <button 
                      onClick={handleIncrease}
                      disabled={buyQuantity >= laptop.quantity}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-col justify-end h-full pt-6">
                  {laptop.quantity > 0 ? (
                    <span className="text-sm text-green-600 font-medium">
                      ✓ Còn {laptop.quantity} sản phẩm trong kho
                    </span>
                  ) : (
                    <span className="text-sm text-red-500 font-medium">
                      ✗ Tạm hết hàng
                    </span>
                  )}
                </div>
              </div>

              {/* Nút Call to Action */}
              <div className="flex flex-col gap-3 mt-auto">
                <button 
                  onClick={handleBuyNow}
                  disabled={laptop.quantity === 0}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl text-lg uppercase tracking-wide transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex flex-col items-center justify-center shadow-md shadow-red-200"
                >
                  <span>Mua ngay</span>
                  <span className="text-xs font-normal normal-case mt-1 text-red-100">Giao hàng tận nơi hoặc nhận tại cửa hàng</span>
                </button>

                <button 
                  onClick={handleAddToCart}
                  disabled={laptop.quantity === 0}
                  className="w-full bg-white hover:bg-blue-50 text-blue-600 border-2 border-blue-600 font-bold py-3 rounded-xl text-lg transition-colors disabled:border-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Thêm vào giỏ hàng
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* KHỐI MÔ TẢ SẢN PHẨM CHI TIẾT (Chiếm nửa dưới) */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
            Đặc điểm nổi bật của {laptop.name}
          </h2>
          
          <div className="prose prose-blue max-w-none text-gray-700 leading-loose">
            <p className="whitespace-pre-wrap text-base lg:text-lg">
              {laptop.description ? laptop.description : (
                "Sản phẩm này hiện chưa có bài viết mô tả chi tiết. Vui lòng tham khảo thông số kỹ thuật hoặc liên hệ tư vấn viên để biết thêm thông tin."
              )}
            </p>
            
            {/* Ảnh minh họa trong bài viết (Tái sử dụng ảnh gốc để demo) */}
            <div className="my-8 text-center">
              <img 
                src={laptop.imageUrl} 
                alt={`Mô tả ${laptop.name}`} 
                className="mx-auto rounded-xl max-h-[400px] object-contain bg-gray-50 p-4 border border-gray-100"
              />
              <p className="text-sm text-gray-500 mt-3 italic text-center">
                Thiết kế sang trọng, hiệu năng vượt trội của {laptop.name}
              </p>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetailPage;