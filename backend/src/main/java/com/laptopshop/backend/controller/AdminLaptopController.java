package com.laptopshop.backend.controller;

import com.laptopshop.backend.entity.Laptop;
import com.laptopshop.backend.service.AdminLaptopService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin/laptops")
public class AdminLaptopController {

    @Autowired
    private AdminLaptopService adminService;

    @GetMapping
    public List<Laptop> getAll() {
        return adminService.getAllLaptopsForAdmin();
    }

    @PostMapping
    public Laptop addLaptop(@RequestBody Laptop laptop) {
        return adminService.addLaptop(laptop);
    }

    @PutMapping("/{id}")
    public Laptop updateLaptop(@PathVariable Long id, @RequestBody Laptop laptop) {
        return adminService.updateLaptopInfo(id, laptop);
    }

    @PatchMapping("/{id}/stock")
    public Laptop updateStock(@PathVariable Long id, @RequestParam Integer quantity) {
        return adminService.updateStock(id, quantity);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<String> toggleStatus(@PathVariable Long id) {
        adminService.toggleSoftDelete(id);
        return ResponseEntity.ok("Đã cập nhật trạng thái hiển thị của sản phẩm!");
    }
}