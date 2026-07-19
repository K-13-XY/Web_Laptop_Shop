package com.laptopshop.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**") // Áp dụng cho tất cả các API bắt đầu bằng /api/
                .allowedOrigins("http://localhost:3000") // Cho phép ReactJS (cổng 3000) truy cập
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Các phương thức được phép
                .allowedHeaders("*") // Cho phép tất cả các loại header
                .allowCredentials(true); // Cho phép gửi cookie hoặc thông tin xác thực nếu cần
    }
}