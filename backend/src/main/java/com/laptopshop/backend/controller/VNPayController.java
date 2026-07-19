package com.laptopshop.backend.controller;

import com.laptopshop.backend.service.OrderService;
import com.laptopshop.backend.service.VNPayService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/vnpay")
@CrossOrigin(origins = "http://localhost:3000") // Đảm bảo frontend gọi được
public class VNPayController {

    @Autowired
    private VNPayService vnPayService;

    @Autowired
    private OrderService orderService;

    @GetMapping("/create-url")
    public ResponseEntity<?> createPaymentUrl(
            @RequestParam Long orderId,
            @RequestParam Long amount,
            HttpServletRequest request) {
        try {
            // Lấy IP của Client để truyền cho VNPay
            String ipAddress = request.getHeader("X-FORWARDED-FOR");  
            if (ipAddress == null) {  
                ipAddress = request.getRemoteAddr();  
            }
            
            String paymentUrl = vnPayService.createPaymentUrl(orderId, amount, ipAddress);
            Map<String, String> response = new HashMap<>();
            response.put("url", paymentUrl);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Lỗi tạo URL VNPay: " + e.getMessage());
        }
    }

    // Webhook IPN do VNPay gọi ẩn về Backend
    @GetMapping("/ipn")
    public ResponseEntity<?> vnpayIpn(@RequestParam Map<String, String> params) {
        try {
            boolean isValidSignature = vnPayService.verifyPayment(params);
            
            if (!isValidSignature) {
                Map<String, String> response = new HashMap<>();
                response.put("RspCode", "97");
                response.put("Message", "Invalid signature");
                return ResponseEntity.ok(response);
            }

            // Lấy ra Order ID và kết quả giao dịch
            String orderInfo = params.get("vnp_OrderInfo");
            String responseCode = params.get("vnp_ResponseCode");
            
            // Tách Order ID từ chuỗi "Thanh toan don hang:{orderId}"
            Long orderId = null;
            if (orderInfo != null && orderInfo.contains(":")) {
                orderId = Long.parseLong(orderInfo.split(":")[1]);
            }

            if (orderId != null) {
                if ("00".equals(responseCode)) {
                    // Thanh toán thành công
                    orderService.updatePaymentStatus(orderId, "PAID");
                } else {
                    // Thanh toán thất bại hoặc bị hủy
                    // orderService.updatePaymentStatus(orderId, "FAILED");
                }
            }

            // Trả về cho VNPay biết là đã nhận được kết quả (RspCode 00)
            Map<String, String> response = new HashMap<>();
            response.put("RspCode", "00");
            response.put("Message", "Confirm Success");
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("RspCode", "99");
            response.put("Message", "Unknown error");
            return ResponseEntity.ok(response);
        }
    }
}
