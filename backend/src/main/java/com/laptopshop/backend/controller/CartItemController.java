package com.laptopshop.backend.controller;

import com.laptopshop.backend.entity.CartItem;
import com.laptopshop.backend.service.CartItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartItemController {

    @Autowired
    private CartItemService cartItemService;

    @GetMapping("/user/{userId}")
    public List<CartItem> getCart(@PathVariable Long userId) {
        return cartItemService.getCartByUser(userId);
    }

    @PostMapping("/add")
    public CartItem addToCart(@RequestBody CartItem cartItem) {
        return cartItemService.addToCart(cartItem);
    }

    @DeleteMapping("/remove/{userId}/{productId}")
    public void removeFromCart(@PathVariable Long userId, @PathVariable Long productId) {
        cartItemService.removeFromCart(userId, productId);
    }

    @DeleteMapping("/clear/{userId}")
    public void clearCart(@PathVariable Long userId) {
        cartItemService.clearCart(userId);
    }
}