package com.laptopshop.backend.dto.admin;

import lombok.Data;

@Data
public class AdminOrderItemCreateDTO {
    private Long laptopId;
    private Integer quantity;
}
