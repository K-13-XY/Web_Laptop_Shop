package com.laptopshop.backend.dto.admin;

import lombok.Data;
import java.util.List;

@Data
public class AdminOrderCreateDTO {
    private Long userId;
    private String shippingAddress;
    private String phoneReceiver;
    private String notes;
    private String paymentMethod;
    private List<AdminOrderItemCreateDTO> items;
}
