package com.laptopshop.backend.repository;

import com.laptopshop.backend.entity.Laptop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LaptopRepository extends JpaRepository<Laptop, Long> {
    
    // Dành cho Khách hàng: Lấy tất cả sản phẩm CHƯA BỊ XÓA
    List<Laptop> findByIsDeletedFalse();

    // Dành cho Khách hàng: Tìm kiếm theo tên nhưng loại trừ sản phẩm đã xóa
    List<Laptop> findByNameContainingIgnoreCaseAndIsDeletedFalse(String keyword);

    // Dành cho Khách hàng: Xem chi tiết 1 sản phẩm (nếu bị xóa rồi thì báo lỗi không tìm thấy)
    Optional<Laptop> findByIdAndIsDeletedFalse(Long id);
}