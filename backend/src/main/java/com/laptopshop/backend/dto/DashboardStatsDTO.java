package com.laptopshop.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDTO {
    private Double totalRevenue;
    private Long ordersPending;
    private Long totalUsers;
    private List<RevenueByMonthDTO> revenueByMonth;
    private List<OrderStatusCountDTO> orderStatusCounts;
}
