import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchLaptops } from '../services/laptopService';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  const handleExecuteSearch = () => {
    onSearch(searchTerm); // Gửi từ khóa lên Component cha
    setShowDropdown(false); // Ẩn dropdown
  };

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
      setShowDropdown(false);
      return;
    }
    
    setShowDropdown(true);
    setIsSearching(true);

    const delayDebounceFn = setTimeout(async () => {
      try {
        const results = await searchLaptops(searchTerm);
        setSearchResults(results);
      } catch (error) {
        console.log("Lỗi tìm kiếm");
      } finally {
        setIsSearching(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div className="relative w-full text-gray-800 z-50">
      {/* Ô nhập liệu */}
      <input 
        type="text" 
        placeholder="Tìm kiếm laptop (VD: MacBook, Dell...)" 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleExecuteSearch();
        }}
        onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
        onFocus={() => searchTerm.trim() !== '' && setShowDropdown(true)}
        className="w-full bg-white px-4 py-2.5 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm"
      />
      
      {/* Nút Kính lúp */}
      <button 
        onClick={handleExecuteSearch}
        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>

      {/* DROPDOWN KẾT QUẢ TÌM KIẾM */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 max-h-96 overflow-y-auto overflow-x-hidden">
          {isSearching ? (
            <div className="p-4 text-center text-gray-500 text-sm">Đang tìm kiếm...</div>
          ) : searchResults.length === 0 ? (
            <div className="p-4 text-center text-gray-500 text-sm">Không tìm thấy sản phẩm nào khớp với "{searchTerm}"</div>
          ) : (
            <div className="py-2">
              {searchResults.map((laptop) => (
                <div key={laptop.id} 
                  onClick={() => { 
                    navigate(`/product/${laptop.id}`); 
                    setShowDropdown(false); 
                    }
                  } 
                  className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-0">
                  <img src={laptop.imageUrl} alt={laptop.name} className="w-12 h-12 object-cover rounded-md border border-gray-200" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-800 truncate">{laptop.name}</h4>
                    <p className="text-xs text-gray-500 truncate">{laptop.cpu} | {laptop.ram} | {laptop.storage}</p>
                  </div>
                  <div className="text-sm font-bold text-red-500 whitespace-nowrap">{laptop.price.toLocaleString('vi-VN')} đ</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;