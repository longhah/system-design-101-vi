---
title: 'Những trường hợp sử dụng chính của load balancer'
description: 'Khám phá những trường hợp sử dụng chính của load balancer trong kiến trúc hiện đại.'
image: 'https://assets.bytebytego.com/diagrams/0046-top-6-load-balancer-use-cases.png'
createdAt: '2024-02-04'
draft: false
categories:
  - api-web-development
tags:
  - Load Balancing
  - Scalability
---

![](https://assets.bytebytego.com/diagrams/0046-top-6-load-balancer-use-cases.png)

Sơ đồ trên trình bày 6 trường hợp sử dụng load balancer phổ biến nhất.

*   **Phân phối lưu lượng**
    Load balancer phân phối đều lưu lượng đến giữa nhiều server, ngăn không cho bất kỳ server nào bị quá tải. Điều này giúp duy trì hiệu năng, khả năng mở rộng và độ tin cậy tối ưu cho ứng dụng hoặc website.

*   **Tính sẵn sàng cao**
    Load balancer nâng cao tính sẵn sàng của hệ thống bằng cách chuyển hướng lưu lượng khỏi các server bị lỗi hoặc không khỏe mạnh sang những server khỏe mạnh. Nhờ đó dịch vụ không bị gián đoạn ngay cả khi một số server gặp sự cố.

*   **Kết thúc SSL (SSL Termination)**
    Load balancer có thể đảm nhiệm việc mã hóa và giải mã SSL/TLS thay cho các server backend, giảm tải công việc cho chúng và cải thiện hiệu năng tổng thể.

*   **Duy trì session (Session Persistence)**
    Với những ứng dụng cần giữ session của người dùng trên một server cụ thể, load balancer có thể đảm bảo các request tiếp theo từ người dùng đó được gửi tới cùng một server.

*   **Khả năng mở rộng**
    Load balancer hỗ trợ mở rộng theo chiều ngang bằng cách quản lý hiệu quả lưu lượng tăng lên. Có thể dễ dàng thêm server vào pool, và load balancer sẽ phân phối lưu lượng tới tất cả các server.

*   **Giám sát sức khỏe**
    Load balancer liên tục giám sát tình trạng và hiệu năng của các server, loại bỏ những server bị lỗi hoặc không khỏe mạnh khỏi pool để duy trì hiệu năng tối ưu.
