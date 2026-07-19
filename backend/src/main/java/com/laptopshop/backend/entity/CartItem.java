package com.laptopshop.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "cart_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Giỏ hàng này của User nào
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // Sản phẩm được thêm vào là gì
    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Laptop product;

    @Column(nullable = false)
    private Integer quantity;
}