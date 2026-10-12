---
title: 'Reverse Proxy vs. API Gateway vs. Load Balancer'
description: 'Hiểu sự khác biệt giữa reverse proxy, API gateway và load balancer.'
image: 'https://assets.bytebytego.com/diagrams/0320-reverse-gateway-lb.png'
createdAt: '2024-02-09'
draft: false
categories:
  - api-web-development
tags:
  - API Gateway
  - Load Balancing
---

![](https://assets.bytebytego.com/diagrams/0320-reverse-gateway-lb.png)

Vì các website và ứng dụng hiện đại giống như những tổ ong bận rộn, chúng ta dùng nhiều công cụ khác nhau để quản lý sự nhộn nhịp đó. Ở đây chúng ta sẽ khám phá ba siêu anh hùng: Reverse Proxy, API Gateway và Load Balancer.

*   **Reverse Proxy:** đổi danh tính
    *   Lấy dữ liệu một cách bí mật, giữ server ẩn khỏi tầm nhìn.
    *   Hoàn hảo để che chắn các website nhạy cảm khỏi tấn công mạng và những con mắt tò mò.
*   **API Gateway:** người đưa thư
    *   Phân phối request đến đúng service.
    *   Lý tưởng cho các ứng dụng nhộn nhịp với nhiều service giao tiếp với nhau.
*   **Load Balancer:** cảnh sát giao thông
    *   Điều hướng traffic đồng đều qua các server, ngăn tắc nghẽn
    *   Thiết yếu cho các website phổ biến có traffic nặng và nhu cầu cao.

Tóm lại, chọn Reverse Proxy khi cần ẩn danh, API Gateway cho giao tiếp có tổ chức, và Load Balancer để kiểm soát traffic. Đôi khi, thật khôn ngoan khi có cả ba - chúng tạo thành một đội siêu anh hùng giữ cho vương quốc số của bạn an toàn và hiệu quả.
