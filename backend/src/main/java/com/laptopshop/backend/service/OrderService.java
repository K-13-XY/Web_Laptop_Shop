package com.laptopshop.backend.service;

import com.laptopshop.backend.dto.admin.AdminOrderCreateDTO;
import com.laptopshop.backend.dto.admin.AdminOrderItemCreateDTO;
import com.laptopshop.backend.dto.admin.AdminOrderUpdateDTO;
import com.laptopshop.backend.entity.Laptop;
import com.laptopshop.backend.entity.Order;
import com.laptopshop.backend.entity.OrderItem;
import com.laptopshop.backend.entity.User;
import com.laptopshop.backend.repository.LaptopRepository;
import com.laptopshop.backend.repository.OrderRepository;
import com.laptopshop.backend.repository.UserRepository;

import jakarta.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private LaptopRepository laptopRepository; // Cần để trừ tồn kho

    @Autowired
    private UserRepository userRepository;

    // Lấy tất cả đơn hàng trên hệ thống (Dành cho Admin)
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    // Lấy chi tiết 1 đơn hàng theo ID
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng ID: " + id));
    }

    // Lấy danh sách đơn hàng của 1 khách hàng (Lịch sử mua hàng)
    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    // Tạo đơn hàng mới (Khi khách bấm Xác nhận thanh toán)
    @Transactional // Rất quan trọng: Đảm bảo nếu lỗi 1 bước thì toàn bộ sẽ rollback
    public Order createOrder(Order order) {
        // 1. Đảm bảo các trạng thái mặc định không bị null do frontend gửi thiếu
        order.setStatus("PENDING");
        order.setPaymentStatus("UNPAID");
        if (order.getPaymentMethod() == null) {
            order.setPaymentMethod("COD");
        }

        // 2. Gán ngược quan hệ Order vào từng OrderItem
        if (order.getOrderItems() != null) {
            order.getOrderItems().forEach(item -> {
                item.setOrder(order);
                
                // 2. Trừ số lượng tồn kho của Laptop
                Laptop laptop = laptopRepository.findById(item.getProduct().getId())
                    .orElseThrow(() -> new RuntimeException("Sản phẩm không tồn tại"));
                
                if (laptop.getQuantity() < item.getQuantity()) {
                    throw new RuntimeException("Sản phẩm " + laptop.getName() + " không đủ hàng!");
                }
                
                laptop.setQuantity(laptop.getQuantity() - item.getQuantity());
                laptopRepository.save(laptop);
            });
        }
        
        // 3. Lưu toàn bộ Order (JPA sẽ tự lưu luôn list OrderItems nhờ CascadeType.ALL)
        return orderRepository.save(order);
    }

    public Order updateStatus(Long id, String status) {
        Order order = getOrderById(id);
        order.setStatus(status);
        return orderRepository.save(order);
    }
    
    public Order updatePaymentStatus(Long id, String paymentStatus) {
        Order order = getOrderById(id);
        order.setPaymentStatus(paymentStatus);
        return orderRepository.save(order);
    }
    
    // Thống kê doanh thu cơ bản cho Admin
    public Double calculateRevenue() {
        return getAllOrders().stream()
                .filter(o -> "DELIVERED".equals(o.getStatus()))
                .mapToDouble(Order::getTotalAmount)
                .sum();
    }

    // --- CÁC HÀM DÀNH CHO ADMIN ---

    public Page<Order> getOrdersForAdmin(String phone, String status, String paymentStatus, Pageable pageable) {
        return orderRepository.findOrdersByFilters(phone, status, paymentStatus, pageable);
    }

    @Transactional
    public Order createOrderByAdmin(AdminOrderCreateDTO dto) {
        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng có ID: " + dto.getUserId()));

        Order order = new Order();
        order.setUser(user);
        order.setShippingAddress(dto.getShippingAddress());
        order.setPhoneReceiver(dto.getPhoneReceiver());
        order.setNotes(dto.getNotes());
        order.setPaymentMethod(dto.getPaymentMethod() != null ? dto.getPaymentMethod() : "COD");
        order.setStatus("PENDING");
        order.setPaymentStatus("UNPAID");

        List<OrderItem> orderItems = new ArrayList<>();
        double totalAmount = 0.0;

        if (dto.getItems() == null || dto.getItems().isEmpty()) {
            throw new RuntimeException("Đơn hàng phải có ít nhất 1 sản phẩm.");
        }

        for (AdminOrderItemCreateDTO itemDto : dto.getItems()) {
            Laptop laptop = laptopRepository.findById(itemDto.getLaptopId())
                    .orElseThrow(() -> new RuntimeException("Sản phẩm không tồn tại ID: " + itemDto.getLaptopId()));
            
            if (laptop.getQuantity() < itemDto.getQuantity()) {
                throw new RuntimeException("Sản phẩm " + laptop.getName() + " không đủ hàng!");
            }

            laptop.setQuantity(laptop.getQuantity() - itemDto.getQuantity());
            laptopRepository.save(laptop);

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(laptop);
            orderItem.setQuantity(itemDto.getQuantity());
            orderItem.setPrice(laptop.getPrice()); 

            orderItems.add(orderItem);
            totalAmount += (laptop.getPrice() * itemDto.getQuantity());
        }

        order.setOrderItems(orderItems);
        order.setTotalAmount(totalAmount);

        return orderRepository.save(order);
    }

    @Transactional
    public Order updateOrderByAdmin(Long id, AdminOrderUpdateDTO dto) {
        Order order = getOrderById(id);

        // If canceling, we might want to restore stock, but keeping it simple for now as requested.
        // Usually, in a real app, if order.getStatus() != CANCELLED and dto.getStatus() == CANCELLED -> restore stock.

        if (dto.getStatus() != null) order.setStatus(dto.getStatus());
        if (dto.getPaymentStatus() != null) order.setPaymentStatus(dto.getPaymentStatus());
        if (dto.getNotes() != null) order.setNotes(dto.getNotes());

        return orderRepository.save(order);
    }
}