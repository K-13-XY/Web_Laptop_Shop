import { createContext, useState, useContext, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const {user} = useAuth();

  // Khởi tạo giỏ hàng từ localStorage nếu có
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    if (user) {
      // Nếu có user đăng nhập, gọi API lấy giỏ hàng của họ
      const fetchCartFromDB = async () => {
        try {
          const response = await axios.get(`http://localhost:8080/api/cart/user/${user.id}`);
          
          // Data Backend trả về có dạng { id, product: {...}, quantity }
          // Ta cần map lại cho giống cấu trúc cartItems ở Frontend (Gộp chung lại)
          const dbCart = response.data.map(item => ({
            ...item.product, // Lấy toàn bộ thông tin laptop (id, name, price...)
            cartQuantity: item.quantity // Lấy số lượng trong giỏ
          }));
          
          setCartItems(dbCart);
        } catch (error) {
          console.error("Lỗi đồng bộ giỏ hàng từ Database:", error);
        }
      };
      fetchCartFromDB();
    } else {
      // Nếu user đăng xuất (user = null), reset giỏ hàng về rỗng
      setCartItems([]);
    }
  }, [user]);

  // Lưu giỏ hàng vào localStorage mỗi khi có thay đổi
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Hàm thêm sản phẩm vào giỏ
  const addToCart = async (product, quantity) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        // Nếu đã có, tăng số lượng
        return prevItems.map(item =>
          item.id === product.id 
            ? { ...item, cartQuantity: item.cartQuantity + quantity } 
            : item
        );
      }
      // Nếu chưa có, thêm mới
      return [...prevItems, { ...product, cartQuantity: quantity }];
    });

    if (user) {
      try {
        await axios.post('http://localhost:8080/api/cart/add', {
          user: { id: user.id },
          product: { id: product.id },
          quantity: quantity
        });
      } catch (error) {
        console.error("Lỗi lưu giỏ hàng vào DB:", error);
      }
    }
  };

  // Hàm xóa sản phẩm
  const removeFromCart = async (productId) => {
      setCartItems(prevItems => prevItems.filter(item => item.id !== productId));

      if (user) {
        try {
          await axios.delete(`http://localhost:8080/api/cart/remove/${user.id}/${productId}`);
        } catch (error) {
          console.error("Lỗi xóa sản payment khỏi DB:", error);
        }
      }
    };

  // Tính tổng tiền
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.cartQuantity), 0);
  };

  // xóa cart sau khi thanh toán
  const clearCart = useCallback(async () => {
    setCartItems([]);
    localStorage.removeItem('cart');

    if (user) {
      try {
        await axios.delete(`http://localhost:8080/api/cart/clear/${user.id}`);
      } catch (error) {
        console.error("Lỗi làm sạch giỏ hàng trên DB:", error);
      }
    }
  }, [user]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, getCartTotal, clearCart}}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);