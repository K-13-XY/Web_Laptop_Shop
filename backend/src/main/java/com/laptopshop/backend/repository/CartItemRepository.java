package com.laptopshop.backend.repository;

import com.laptopshop.backend.entity.CartItem;

import jakarta.transaction.Transactional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    // Tìm tất cả sản phẩm trong giỏ hàng của một người dùng nhất định
    List<CartItem> findByUserId(Long userId);
    
    // Tìm một sản phẩm cụ thể trong giỏ của người dùng (để kiểm tra xem đã tồn tại chưa)
    CartItem findByUserIdAndProductId(Long userId, Long productId);

    // Xóa một sản phẩm cụ thể khỏi giỏ của người dùng
    @Transactional
    void deleteByUserIdAndProductId(Long userId, Long productId);

    @Transactional
    void deleteByUserId(Long userId);
}