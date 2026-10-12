---
title: '10 nguyên tắc xây dựng hệ thống thanh toán bền vững'
description: '10 nguyên tắc xây dựng hệ thống thanh toán bền vững, dựa trên kinh nghiệm của Shopify.'
image: 'https://assets.bytebytego.com/diagrams/0336-shopify.png'
createdAt: '2024-03-07'
draft: false
categories:
  - real-world-case-studies
tags:
  - payment systems
  - resilience
---

![](https://assets.bytebytego.com/diagrams/0336-shopify.png)

Shopify có những lời khuyên quý giá để xây dựng hệ thống thanh toán bền vững.

### Giảm timeout và để dịch vụ thất bại sớm

Timeout mặc định là 60 giây. Theo kinh nghiệm của Shopify, read timeout 5 giây và write timeout 1 giây là thiết lập khá ổn.

### Cài đặt circuit breaker

Shopify phát triển Semian để bảo vệ các dịch vụ Net::HTTP, MySQL, Redis và gRPC bằng circuit breaker trong Ruby.

### Quản lý năng lực xử lý (capacity)

Nếu có 50 yêu cầu đến hàng đợi và mỗi yêu cầu mất trung bình 100 mili giây để xử lý, thông lượng của ta là 500 yêu cầu mỗi giây.

### Thêm giám sát và cảnh báo

Cuốn sách về site reliability engineering (SRE) của Google liệt kê bốn "tín hiệu vàng" mà hệ thống hướng đến người dùng cần được giám sát: độ trễ, lưu lượng, lỗi và độ bão hoà.

### Triển khai structured logging

Ta lưu log ở một nơi tập trung và giúp chúng dễ tìm kiếm.

### Dùng idempotency key

Dùng Universally Unique Lexicographically Sortable Identifier (ULID) cho các idempotency key thay vì UUID phiên bản 4 ngẫu nhiên.

### Nhất quán trong đối soát (reconciliation)

Lưu các điểm lệch đối soát với đối tác tài chính của Shopify vào cơ sở dữ liệu.

### Đưa load testing vào quy trình

Shopify thường xuyên mô phỏng các đợt flash sale lưu lượng lớn để có kết quả benchmark.

### Làm chủ việc quản lý sự cố

Mỗi kênh sự cố có 3 vai trò: Incident Manager on Call (IMOC), Support Response Manager (SRM) và chủ sở hữu dịch vụ (service owner).

### Tổ chức họp rút kinh nghiệm sau sự cố

Với mỗi sự cố, Shopify đặt ra 3 câu hỏi: Chính xác điều gì đã xảy ra? Ta đã có những giả định sai nào về hệ thống? Ta có thể làm gì để ngăn điều này xảy ra?
