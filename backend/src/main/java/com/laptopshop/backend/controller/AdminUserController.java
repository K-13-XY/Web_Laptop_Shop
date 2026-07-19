package com.laptopshop.backend.controller;

import com.laptopshop.backend.dto.admin.UserCreateDTO;
import com.laptopshop.backend.dto.admin.UserUpdateDTO;
import com.laptopshop.backend.entity.User;
import com.laptopshop.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/users")
@PreAuthorize("hasRole('ADMIN')")
public class AdminUserController {

    @Autowired
    private UserService userService;

    @GetMapping
    public ResponseEntity<Page<User>> getUsers(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String role,
            @RequestParam(required = false) Boolean isLocked,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        
        // Convert empty strings to null for the query
        String keywordParam = (search != null && !search.trim().isEmpty()) ? search.trim() : null;
        String roleParam = (role != null && !role.trim().isEmpty()) ? role.trim() : null;

        Page<User> users = userService.getUsersForAdmin(keywordParam, roleParam, isLocked, pageable);
        
        // Hide passwords
        users.forEach(u -> u.setPassword(null));
        
        return ResponseEntity.ok(users);
    }

    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody UserCreateDTO dto) {
        User createdUser = userService.createUserByAdmin(dto);
        createdUser.setPassword(null);
        return ResponseEntity.ok(createdUser);
    }

    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody UserUpdateDTO dto) {
        User updatedUser = userService.updateUserByAdmin(id, dto);
        updatedUser.setPassword(null);
        return ResponseEntity.ok(updatedUser);
    }

    @PatchMapping("/{id}/lock")
    public ResponseEntity<User> toggleLock(@PathVariable Long id) {
        User updatedUser = userService.toggleLock(id);
        updatedUser.setPassword(null);
        return ResponseEntity.ok(updatedUser);
    }
}
