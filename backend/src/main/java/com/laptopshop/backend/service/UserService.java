package com.laptopshop.backend.service;

import com.laptopshop.backend.dto.admin.UserCreateDTO;
import com.laptopshop.backend.dto.admin.UserUpdateDTO;
import com.laptopshop.backend.entity.User;
import com.laptopshop.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder; 
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Gọi công cụ mã hóa 
    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng có ID: " + id));
    }

    // Cập nhật hàm Đăng ký
    public User createUser(User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email này đã được sử dụng!");
        }
        
        // MÃ HÓA MẬT KHẨU TRƯỚC KHI LƯU
        // Lấy mật khẩu gốc (ví dụ: "matkhau123") -> Đem đi mã hóa -> Set lại vào đối tượng user
        String encodedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(encodedPassword);
        
        return userRepository.save(user);
    }

    public User registerUser(User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email này đã được sử dụng!");
        }
        
        String encodedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(encodedPassword);
        user.setRole("CUSTOMER"); // Phân quyền mặc định
        user.setIsLocked(false);
        
        return userRepository.save(user);
    }

    public User update(Long id, User userDetails) {
        User user = getUserById(id);
        user.setFullName(userDetails.getFullName());
        user.setPhone(userDetails.getPhone());
        user.setAddress(userDetails.getAddress());
        // Không cập nhật mật khẩu ở đây, nên làm 1 hàm đổi mật khẩu riêng
        return userRepository.save(user);
    }

    public User getByEmail(String email) {
        return userRepository.findByEmail(email).orElse(null);
    }

    // --- CÁC HÀM DÀNH CHO ADMIN ---
    
    public Page<User> getUsersForAdmin(String keyword, String role, Boolean isLocked, Pageable pageable) {
        return userRepository.findUsersByFilters(keyword, role, isLocked, pageable);
    }

    public User createUserByAdmin(UserCreateDTO dto) {
        if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Email này đã được sử dụng!");
        }

        User user = new User();
        user.setEmail(dto.getEmail());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setFullName(dto.getFullName());
        user.setPhone(dto.getPhone());
        user.setAddress(dto.getAddress());
        user.setRole(dto.getRole() != null ? dto.getRole() : "CUSTOMER");
        user.setIsLocked(false);

        return userRepository.save(user);
    }

    public User updateUserByAdmin(Long id, UserUpdateDTO dto) {
        User user = getUserById(id);
        user.setFullName(dto.getFullName());
        user.setPhone(dto.getPhone());
        user.setAddress(dto.getAddress());
        if (dto.getRole() != null) {
            user.setRole(dto.getRole());
        }
        return userRepository.save(user);
    }

    public User toggleLock(Long id) {
        User user = getUserById(id);
        user.setIsLocked(!user.getIsLocked());
        return userRepository.save(user);
    }
}