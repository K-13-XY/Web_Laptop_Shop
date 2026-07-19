package com.laptopshop.backend.service;

import com.laptopshop.backend.dto.DashboardStatsDTO;
import com.laptopshop.backend.dto.OrderStatusCountDTO;
import com.laptopshop.backend.dto.RevenueByMonthDTO;
import com.laptopshop.backend.repository.OrderRepository;
import com.laptopshop.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    public DashboardStatsDTO getDashboardStats() {
        Double totalRevenue = orderRepository.getTotalRevenue();
        if (totalRevenue == null) totalRevenue = 0.0;

        long ordersPending = orderRepository.countByStatus("PENDING");
        long totalUsers = userRepository.count();

        List<RevenueByMonthDTO> revenueByMonth = orderRepository.getRevenueByMonth();
        List<OrderStatusCountDTO> orderStatusCounts = orderRepository.getOrderStatusCounts();

        return new DashboardStatsDTO(
                totalRevenue,
                ordersPending,
                totalUsers,
                revenueByMonth,
                orderStatusCounts
        );
    }
}
