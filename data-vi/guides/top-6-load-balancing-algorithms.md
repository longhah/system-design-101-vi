---
title: 'Top 6 thuật toán load balancing'
description: 'Khám phá chi tiết top 6 thuật toán load balancing.'
image: "https://assets.bytebytego.com/diagrams/0251-lb-algorithms.png"
createdAt: "2024-03-05"
draft: false
categories:
  - software-development
tags:
  - "Load Balancing"
  - "Algorithms"
---

![](https://assets.bytebytego.com/diagrams/0251-lb-algorithms.png)

## Top 6 thuật toán load balancing

*   **Thuật toán tĩnh**

    *   Round robin

        Yêu cầu của client được gửi đến các service instance khác nhau theo thứ tự tuần tự. Các service thường được yêu cầu phải stateless.

    *   Sticky round-robin

        Đây là một cải tiến của thuật toán round-robin. Nếu yêu cầu đầu tiên của Alice được gửi đến service A, các yêu cầu sau đó cũng được gửi đến service A.

    *   Weighted round-robin

        Quản trị viên có thể chỉ định trọng số cho từng service. Những service có trọng số cao hơn sẽ xử lý nhiều yêu cầu hơn.

    *   Hash

        Thuật toán này áp dụng hàm băm lên IP hoặc URL của các yêu cầu đến. Các yêu cầu được định tuyến đến instance phù hợp dựa trên kết quả của hàm băm.

*   **Thuật toán động**

    *   Least connections

        Yêu cầu mới được gửi đến service instance có ít kết nối đồng thời nhất.

    *   Least response time

        Yêu cầu mới được gửi đến service instance có thời gian phản hồi nhanh nhất.
