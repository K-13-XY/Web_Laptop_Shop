package com.laptopshop.backend.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import java.util.Arrays;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())
            // Tắt session vì ta đang dùng JWT (Stateless)
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Những API ĐƯỢC PHÉP truy cập tự do (Ai cũng xem được)
                .requestMatchers("/api/auth/**").permitAll() // Đăng nhập
                .requestMatchers("/api/users").permitAll() // Đăng ký
                .requestMatchers("/api/laptops/**").permitAll() // Xem danh sách và chi tiết laptop
                .requestMatchers("/api/vnpay/**").permitAll() // Webhook và URL VNPay
                
                // Những API BẮT BUỘC phải có Token hợp lệ mới được vào
                .requestMatchers("/api/cart/**").authenticated() // Xem, thêm, sửa giỏ hàng
                .requestMatchers("/api/orders/**").authenticated() // Thanh toán, xem lịch sử đơn
                
                // Bất kỳ request nào khác cũng phải xác thực
                .anyRequest().authenticated()
            );

        // Thêm JwtAuthenticationFilter đứng trước UsernamePasswordAuthenticationFilter
        http.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        
        // Cho phép Frontend ở cổng 3000 truy cập
        configuration.setAllowedOrigins(Arrays.asList("http://localhost:3000")); 
        
        // Cho phép các phương thức HTTP cần thiết
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        
        // Cho phép gửi các Header (đặc biệt là Authorization chứa Token)
        configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Accept"));
        
        // Cần thiết nếu ứng dụng có xác thực (Cookie, Token)
        configuration.setAllowCredentials(true); 

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        // Áp dụng cấu hình này cho toàn bộ các API (/**)
        source.registerCorsConfiguration("/**", configuration); 
        return source;
    }
}