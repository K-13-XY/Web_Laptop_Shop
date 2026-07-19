package com.laptopshop.backend.controller;

import com.laptopshop.backend.dto.admin.AdminOrderCreateDTO;
import com.laptopshop.backend.dto.admin.AdminOrderUpdateDTO;
import com.laptopshop.backend.entity.Order;
import com.laptopshop.backend.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/orders")
@PreAuthorize("hasRole('ADMIN')")
public class AdminOrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping
    public ResponseEntity<Page<Order>> getOrders(
            @RequestParam(required = false) String phone,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String paymentStatus,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        // Sắp xếp đơn hàng mới nhất lên đầu
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        
        String phoneParam = (phone != null && !phone.trim().isEmpty()) ? phone.trim() : null;
        String statusParam = (status != null && !status.trim().isEmpty()) ? status.trim() : null;
        String paymentStatusParam = (paymentStatus != null && !paymentStatus.trim().isEmpty()) ? paymentStatus.trim() : null;

        Page<Order> orders = orderService.getOrdersForAdmin(phoneParam, statusParam, paymentStatusParam, pageable);
        
        return ResponseEntity.ok(orders);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        Order order = orderService.getOrderById(id);
        return ResponseEntity.ok(order);
    }

    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody AdminOrderCreateDTO dto) {
        Order createdOrder = orderService.createOrderByAdmin(dto);
        return ResponseEntity.ok(createdOrder);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Order> updateOrder(@PathVariable Long id, @RequestBody AdminOrderUpdateDTO dto) {
        Order updatedOrder = orderService.updateOrderByAdmin(id, dto);
        return ResponseEntity.ok(updatedOrder);
    }
}
