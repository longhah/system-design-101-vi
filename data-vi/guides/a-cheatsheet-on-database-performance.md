---
title: 'Bảng tóm tắt hiệu năng cơ sở dữ liệu'
description: 'Hướng dẫn ngắn gọn để tối ưu hiệu năng cơ sở dữ liệu với các chiến lược chính.'
image: "https://assets.bytebytego.com/diagrams/0062-a-cheatsheet-on-database-performance.png"
createdAt: "2024-03-11"
draft: false
categories:
  - database-and-storage
tags:
  - "database"
  - "performance"
---

![](https://assets.bytebytego.com/diagrams/0062-a-cheatsheet-on-database-performance.png)

## Bảng tóm tắt hiệu năng cơ sở dữ liệu

Đây là bảng tóm tắt về hiệu năng cơ sở dữ liệu:

### **1. Đánh chỉ mục (Indexing)**

*   **Mục đích**: Tăng tốc truy xuất dữ liệu.
*   **Lưu ý**:
    *   Đánh chỉ mục quá nhiều có thể làm chậm thao tác ghi.
    *   Thường xuyên xem xét và tối ưu chỉ mục.

### **2. Tối ưu truy vấn**

*   **Kỹ thuật**:
    *   Dùng `EXPLAIN` để phân tích kế hoạch truy vấn.
    *   Tránh `SELECT *`.
    *   Viết mệnh đề `WHERE` hiệu quả.

### **3. Connection Pooling**

*   **Lợi ích**:
    *   Giảm chi phí thiết lập kết nối mới.
    *   Cải thiện thời gian phản hồi.

### **4. Caching**

*   **Các cấp độ**:
    *   Cấp ứng dụng (vd: Memcached, Redis).
    *   Cấp cơ sở dữ liệu (query cache).

### **5. Sharding**

*   **Định nghĩa**: Phân tán dữ liệu trên nhiều cơ sở dữ liệu.
*   **Trường hợp dùng**:
    *   Xử lý tập dữ liệu lớn.
    *   Cải thiện hiệu năng ghi.

### **6. Replication**

*   **Các loại**:
    *   Master-slave.
    *   Master-master.
*   **Mục đích**:
    *   Mở rộng khả năng đọc.
    *   Tính sẵn sàng cao.

### **7. Phần cứng**

*   **Lưu ý**:
    *   Đủ RAM.
    *   Lưu trữ nhanh (SSD).
    *   CPU đủ mạnh.

### **8. Giám sát**

*   **Chỉ số**:
    *   Thời gian phản hồi truy vấn.
    *   Mức sử dụng CPU.
    *   Disk I/O.

### **9. Chuẩn hoá/Phi chuẩn hoá**

*   **Chuẩn hoá**: Giảm dư thừa.
*   **Phi chuẩn hoá**: Cải thiện hiệu năng đọc (đánh đổi bằng sự dư thừa).

### **10. Partitioning (Phân vùng)**

*   **Các loại**:
    *   Ngang.
    *   Dọc.
*   **Mục đích**:
    *   Cải thiện hiệu năng truy vấn.
    *   Quản lý dữ liệu dễ hơn.
