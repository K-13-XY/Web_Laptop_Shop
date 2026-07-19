import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllLaptops } from '../services/laptopService';
import { useCart } from '../contexts/CartContext';

// Nhận searchKeyword và onClearSearch từ App.jsx
const HomePage = ({ searchKeyword, onClearSearch }) => {
  const [laptops, setLaptops] = useState([]);
  const [filterBrand, setFilterBrand] = useState("");
  const [filterPrice, setFilterPrice] = useState("");
  const [filterRam, setFilterRam] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const ITEMS_PER_PAGE = 12;

  useEffect(() => {
    const fetchLaptops = async () => {
      try {
        const data = await getAllLaptops();
        setLaptops(data);
      } catch (error) {
        console.log("Không thể tải dữ liệu");
      }
    };
    fetchLaptops();
  }, []);

  // Reset trang 1 khi đổi bất kỳ tiêu chí lọc hoặc TỪ KHÓA TÌM KIẾM
  useEffect(() => {
    setCurrentPage(1);
  }, [filterBrand, filterPrice, filterRam, sortOption, searchKeyword]);

  const handleClearFilters = () => {
    setFilterBrand("");
    setFilterPrice("");
    setFilterRam("");
    setSortOption("default");
  };

  // LOGIC LỌC DỮ LIỆU
  let processedLaptops = laptops.filter((laptop) => {
    // 1. Lọc theo TỪ KHÓA (Ưu tiên số 1) - Không phân biệt hoa/thường
    if (searchKeyword && !laptop.name.toLowerCase().includes(searchKeyword.toLowerCase())) {
      return false;
    }

    // 2. Lọc theo Hãng, RAM, Giá
    if (filterBrand && laptop.brand !== filterBrand) return false;
    if (filterRam && laptop.ram !== filterRam) return false;
    if (filterPrice) {
      if (filterPrice === 'under15' && laptop.price >= 15000000) return false;
      if (filterPrice === '15to25' && (laptop.price < 15000000 || laptop.price > 25000000)) return false;
      if (filterPrice === 'over25' && laptop.price <= 25000000) return false;
    }
    return true;
  });

  processedLaptops.sort((a, b) => {
    if (sortOption === "price_asc") return a.price - b.price;
    if (sortOption === "price_desc") return b.price - a.price;
    if (sortOption === "name_asc") return a.name.localeCompare(b.name);
    if (sortOption === "name_desc") return b.name.localeCompare(a.name);
    return 0;
  });

  const totalPages = Math.ceil(processedLaptops.length / ITEMS_PER_PAGE);
  const currentLaptops = processedLaptops.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // hàm mua ngay sản phẩm
  const handleBuyNow = (e, laptop) => {
    e.stopPropagation(); // Ngăn việc bị chuyển vào trang chi tiết
    addToCart(laptop, 1);
    navigate('/cart');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* BANNER THÔNG BÁO TÌM KIẾM */}
        {searchKeyword ? (
          <div className="bg-blue-50 text-blue-800 p-4 rounded-xl mb-6 flex justify-between items-center border border-blue-100 shadow-sm">
            <span>Kết quả tìm kiếm cho từ khóa: <strong className="text-lg">"{searchKeyword}"</strong></span>
            <button 
              onClick={onClearSearch} 
              className="text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-lg transition-colors font-semibold"
            >
              Hủy tìm kiếm
            </button>
          </div>
        ) : (
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Laptop Nổi Bật</h1>
        )}

        
        {/* BỘ LỌC SẢN PHẨM */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-4 flex flex-wrap gap-4 items-center border border-gray-100">
          <span className="font-semibold text-gray-700 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            Bộ lọc:
          </span>
          <select value={filterBrand} onChange={(e) => setFilterBrand(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none cursor-pointer hover:bg-gray-100 transition-colors">
            <option value="">Tất cả các hãng</option>
            <option value="Apple">Apple (MacBook)</option>
            <option value="Dell">Dell</option>
            <option value="Asus">Asus</option>
            <option value="Lenovo">Lenovo</option>
            <option value="HP">HP</option>
          </select>
          <select value={filterPrice} onChange={(e) => setFilterPrice(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none cursor-pointer hover:bg-gray-100 transition-colors">
            <option value="">Mọi mức giá</option>
            <option value="under15">Dưới 15 triệu</option>
            <option value="15to25">Từ 15 - 25 triệu</option>
            <option value="over25">Trên 25 triệu</option>
          </select>
          <select value={filterRam} onChange={(e) => setFilterRam(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none cursor-pointer hover:bg-gray-100 transition-colors">
            <option value="">Dung lượng RAM</option>
            <option value="8GB">8 GB</option>
            <option value="16GB">16 GB</option>
            <option value="32GB">32 GB</option>
            <option value="64GB">64 GB</option>
          </select>
          <button onClick={handleClearFilters} className="text-sm text-red-500 hover:text-red-700 font-medium ml-auto px-2 py-1 transition-colors">
            Xóa bộ lọc
          </button>
        </div>

        {/* SẮP XẾP SẢN PHẨM */}
        <div className="flex justify-between items-center mb-6 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
          <span className="text-sm text-gray-500 font-medium px-2">
            Hiển thị <strong className="text-blue-600">{currentLaptops.length}</strong> / tổng {processedLaptops.length} sản phẩm
          </span>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-700">Sắp xếp theo:</span>
            <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} className="bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 outline-none cursor-pointer shadow-sm hover:bg-gray-50 transition-colors">
              <option value="default">Mới nhất (Mặc định)</option>
              <option value="price_asc">Giá: Thấp đến Cao</option>
              <option value="price_desc">Giá: Cao đến Thấp</option>
              <option value="name_asc">Tên: A - Z</option>
              <option value="name_desc">Tên: Z - A</option>
            </select>
          </div>
        </div>

        {/* DANH SÁCH LAPTOP */}
        {processedLaptops.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <span className="text-4xl">😢</span>
            <h2 className="text-xl font-bold text-gray-700 mt-4">Không tìm thấy sản phẩm nào!</h2>
            <p className="text-gray-500 mt-2">Vui lòng thử điều chỉnh lại từ khóa hoặc bộ lọc của bạn.</p>
            <button onClick={() => { handleClearFilters(); onClearSearch(); }} className="mt-4 bg-blue-100 text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-200 transition-colors">
              Xóa tất cả tìm kiếm & bộ lọc
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentLaptops.map((laptop) => (
                <div key={laptop.id} onClick={() => navigate(`/product/${laptop.id}`)} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col group cursor-pointer border border-transparent hover:border-blue-200">
                  <div className="overflow-hidden">
                    <img src={laptop.imageUrl} alt={laptop.name} className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"/>
                  </div>
                  <div className="p-4 flex-grow flex flex-col">
                    <h2 className="text-lg font-semibold text-gray-800 mb-1 truncate" title={laptop.name}>{laptop.name}</h2>
                    <p className="text-sm text-gray-500 mb-3">Hãng: {laptop.brand}</p>
                    <div className="text-xs text-gray-600 mb-4 bg-gray-50 p-2 rounded-md space-y-1">
                      <p>CPU: {laptop.cpu}</p>
                      <p>RAM: {laptop.ram} | Ổ cứng: {laptop.storage}</p>
                    </div>
                    <div className="flex justify-between items-center mt-auto">
                      <span className="text-lg font-bold text-red-500">{laptop.price.toLocaleString('vi-VN')} đ</span>
                      <button onClick={(e) => handleBuyNow(e, laptop)} className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">Mua ngay</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* PHÂN TRANG */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-10 mb-4">
                <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className={`px-4 py-2 rounded-lg font-medium transition-colors ${currentPage === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white text-blue-600 hover:bg-blue-50 border border-blue-200 shadow-sm'}`}>Trước</button>
                {[...Array(totalPages)].map((_, index) => {
                  const pageNumber = index + 1;
                  return (
                    <button key={pageNumber} onClick={() => setCurrentPage(pageNumber)} className={`w-10 h-10 rounded-lg font-medium transition-colors shadow-sm ${currentPage === pageNumber ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'}`}>
                      {pageNumber}
                    </button>
                  );
                })}
                <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className={`px-4 py-2 rounded-lg font-medium transition-colors ${currentPage === totalPages ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white text-blue-600 hover:bg-blue-50 border border-blue-200 shadow-sm'}`}>Sau</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;