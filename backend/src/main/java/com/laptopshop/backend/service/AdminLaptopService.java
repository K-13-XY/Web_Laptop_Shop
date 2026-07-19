package com.laptopshop.backend.service;

import com.laptopshop.backend.entity.Laptop;
import com.laptopshop.backend.repository.LaptopRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AdminLaptopService {

    @Autowired
    private LaptopRepository laptopRepository;

    // Admin được xem TẤT CẢ sản phẩm (kể cả đã xóa mềm)
    public List<Laptop> getAllLaptopsForAdmin() {
        return laptopRepository.findAll();
    }

    public Laptop addLaptop(Laptop laptop) {
        laptop.setIsDeleted(false);
        return laptopRepository.save(laptop);
    }

    public Laptop updateLaptopInfo(Long id, Laptop details) {
        Laptop laptop = laptopRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy laptop"));
        
        laptop.setName(details.getName());
        laptop.setBrand(details.getBrand());
        laptop.setPrice(details.getPrice());
        laptop.setDescription(details.getDescription());
        laptop.setCpu(details.getCpu());
        laptop.setRam(details.getRam());
        laptop.setStorage(details.getStorage());
        laptop.setImageUrl(details.getImageUrl());
        laptop.setQuantity(details.getQuantity());
        
        return laptopRepository.save(laptop);
    }

    public Laptop updateStock(Long id, Integer newQuantity) {
        Laptop laptop = laptopRepository.findById(id).orElseThrow();
        laptop.setQuantity(newQuantity);
        return laptopRepository.save(laptop);
    }

    // Tính năng Xóa mềm / Khôi phục
    public void toggleSoftDelete(Long id) {
        Laptop laptop = laptopRepository.findById(id).orElseThrow();
        laptop.setIsDeleted(!laptop.getIsDeleted()); // Đảo ngược trạng thái
        laptopRepository.save(laptop);
    }
}