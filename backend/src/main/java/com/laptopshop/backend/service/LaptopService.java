package com.laptopshop.backend.service;

import com.laptopshop.backend.entity.Laptop;
import com.laptopshop.backend.repository.LaptopRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LaptopService {

    @Autowired
    private LaptopRepository laptopRepository;

    // Lấy tất cả laptop
    public List<Laptop> getAllLaptops() {
        return laptopRepository.findByIsDeletedFalse();
    }

    // Lấy chi tiết 1 laptop theo ID
    public Laptop getLaptopById(Long id) {
        return laptopRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy laptop với ID: " + id));
    }

    // Tìm kiếm laptop theo tên
    public List<Laptop> searchLaptopsByName(String keyword) {
        return laptopRepository.findByNameContainingIgnoreCaseAndIsDeletedFalse(keyword);
    }

    // Thêm mới 1 laptop
    public Laptop createLaptop(Laptop laptop) {
        return laptopRepository.save(laptop);
    }

    // Cập nhật thông tin laptop
    public Laptop updateLaptop(Long id, Laptop laptopDetails) {
        // Tìm laptop cũ trong DB
        Laptop existingLaptop = getLaptopById(id);
        
        // Cập nhật các trường dữ liệu
        existingLaptop.setName(laptopDetails.getName());
        existingLaptop.setBrand(laptopDetails.getBrand());
        existingLaptop.setPrice(laptopDetails.getPrice());
        existingLaptop.setDescription(laptopDetails.getDescription());
        existingLaptop.setCpu(laptopDetails.getCpu());
        existingLaptop.setRam(laptopDetails.getRam());
        existingLaptop.setStorage(laptopDetails.getStorage());
        existingLaptop.setImageUrl(laptopDetails.getImageUrl());
        existingLaptop.setQuantity(laptopDetails.getQuantity());

        // Lưu lại vào DB
        return laptopRepository.save(existingLaptop);
    }

    // Xóa laptop
    public void deleteLaptop(Long id) {
        Laptop existingLaptop = getLaptopById(id);
        existingLaptop.setIsDeleted(true); 
        laptopRepository.save(existingLaptop);
    }
}