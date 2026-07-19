package com.laptopshop.backend.controller;

import com.laptopshop.backend.entity.Laptop;
import com.laptopshop.backend.service.LaptopService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/laptops")
public class LaptopController {

    @Autowired
    private LaptopService laptopService;

    // Lấy danh sách tất cả: GET /api/laptops
    @GetMapping
    public List<Laptop> getAllLaptops() {
        return laptopService.getAllLaptops();
    }

    // Tìm kiếm theo tên: GET /api/laptops/search?keyword=macbook
    @GetMapping("/search")
    public List<Laptop> searchLaptops(@RequestParam String keyword) {
        return laptopService.searchLaptopsByName(keyword);
    }

    // Lấy chi tiết 1 sản phẩm: GET /api/laptops/{id}
    @GetMapping("/{id}")
    public Laptop getLaptopById(@PathVariable Long id) {
        return laptopService.getLaptopById(id);
    }

    // Thêm mới sản phẩm: POST /api/laptops
    @PostMapping
    public Laptop createLaptop(@RequestBody Laptop laptop) {
        return laptopService.createLaptop(laptop);
    }

    // Cập nhật sản phẩm: PUT /api/laptops/{id}
    @PutMapping("/{id}")
    public Laptop updateLaptop(@PathVariable Long id, @RequestBody Laptop laptop) {
        return laptopService.updateLaptop(id, laptop);
    }

    // Xóa sản phẩm: DELETE /api/laptops/{id}
    @DeleteMapping("/{id}")
    public String deleteLaptop(@PathVariable Long id) {
        laptopService.deleteLaptop(id);
        return "Đã xóa thành công laptop có ID: " + id;
    }
}