package com.laptopshop.backend.dto.admin;

import lombok.Data;

@Data
public class UserCreateDTO {
    private String email;
    private String password;
    private String fullName;
    private String phone;
    private String address;
    private String role;
}
