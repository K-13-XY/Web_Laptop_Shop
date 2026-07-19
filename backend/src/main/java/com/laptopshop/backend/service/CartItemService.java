package com.laptopshop.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.laptopshop.backend.entity.CartItem;
import com.laptopshop.backend.repository.CartItemRepository;

@Service
public class CartItemService {
    @Autowired
    private CartItemRepository cartItemRepository;

    public List<CartItem> getCartByUser(Long userId) {
        return cartItemRepository.findByUserId(userId);
    }

    public CartItem addToCart(CartItem cartItem) {
        // Kiểm tra xem sản phẩm này đã có trong giỏ của User này chưa
        CartItem existingItem = cartItemRepository.findByUserIdAndProductId(
                cartItem.getUser().getId(), 
                cartItem.getProduct().getId()
        );

        if (existingItem != null) {
            // Nếu đã có, cộng dồn số lượng mới vào số lượng cũ
            existingItem.setQuantity(existingItem.getQuantity() + cartItem.getQuantity());
            return cartItemRepository.save(existingItem);
        }

        return cartItemRepository.save(cartItem);
    }

    // public void removeFromCart(Long id) {
    //     cartItemRepository.deleteById(id);
    // }

    // public void clearCart(Long userId) {
    //     List<CartItem> items = getCartByUser(userId);
    //     cartItemRepository.deleteAll(items);
    // }

    public void removeFromCart(Long userId, Long productId) {
        cartItemRepository.deleteByUserIdAndProductId(userId, productId);
    }

    public void clearCart(Long userId) {
        cartItemRepository.deleteByUserId(userId);
    }
}