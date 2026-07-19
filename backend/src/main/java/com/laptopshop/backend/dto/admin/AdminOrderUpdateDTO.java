package com.laptopshop.backend.dto.admin;

import lombok.Data;

@Data
public class AdminOrderUpdateDTO {
    private String status;
    private String paymentStatus;
    private String notes;
}
