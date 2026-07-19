package com.laptopshop.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "order_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Khóa ngoại trỏ về đơn hàng gốc
    @ManyToOne
    @JoinColumn(name = "order_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private Order order;

    // Khóa ngoại trỏ về chiếc laptop được mua
    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Laptop product;

    @Column(nullable = false)
    private Integer quantity;

    @Column(nullable = false)
    private Double price; // Giá tại thời điểm mua hàng
}