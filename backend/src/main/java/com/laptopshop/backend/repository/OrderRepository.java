package com.laptopshop.backend.repository;

import com.laptopshop.backend.entity.Order;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    // Hàm này dùng để lấy lịch sử mua hàng của 1 khách hàng cụ thể
    List<Order> findByUserId(Long userId);

    @Query("SELECT o FROM Order o WHERE " +
           "(:phone IS NULL OR o.phoneReceiver LIKE CONCAT('%', :phone, '%')) " +
           "AND (:status IS NULL OR o.status = :status) " +
           "AND (:paymentStatus IS NULL OR o.paymentStatus = :paymentStatus)")
    Page<Order> findOrdersByFilters(@Param("phone") String phone, @Param("status") String status, @Param("paymentStatus") String paymentStatus, Pageable pageable);

    long countByStatus(String status);

    @Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.status = 'DELIVERED'")
    Double getTotalRevenue();

    @Query("SELECT new com.laptopshop.backend.dto.RevenueByMonthDTO(MONTH(o.createdAt), SUM(o.totalAmount)) " +
           "FROM Order o WHERE o.status = 'DELIVERED' AND YEAR(o.createdAt) = YEAR(CURRENT_DATE) " +
           "GROUP BY MONTH(o.createdAt) ORDER BY MONTH(o.createdAt)")
    List<com.laptopshop.backend.dto.RevenueByMonthDTO> getRevenueByMonth();

    @Query("SELECT new com.laptopshop.backend.dto.OrderStatusCountDTO(o.status, COUNT(o)) " +
           "FROM Order o GROUP BY o.status")
    List<com.laptopshop.backend.dto.OrderStatusCountDTO> getOrderStatusCounts();
}