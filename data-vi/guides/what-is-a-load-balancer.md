---
title: 'Load balancer là gì?'
description: 'Phân phối lưu lượng mạng đến nhiều server để tối ưu tài nguyên.'
image: 'https://assets.bytebytego.com/diagrams/0261-what-is-a-load-balancer.png'
createdAt: '2024-02-28'
draft: false
categories:
  - api-web-development
tags:
  - Load Balancing
  - Networking
---

![](https://assets.bytebytego.com/diagrams/0261-what-is-a-load-balancer.png)

Load balancer là một thiết bị hoặc ứng dụng phần mềm phân phối lưu lượng mạng hoặc lưu lượng ứng dụng đến nhiều server.

*   **Load balancer làm gì?**

    *   Phân phối lưu lượng
    *   Đảm bảo tính sẵn sàng và độ tin cậy
    *   Cải thiện hiệu năng
    *   Mở rộng ứng dụng

*   **Các loại load balancer**

    *   Load balancer phần cứng: Đây là các thiết bị vật lý được thiết kế để phân phối lưu lượng đến các server.
    *   Load balancer phần mềm: Đây là các ứng dụng có thể cài trên phần cứng tiêu chuẩn hoặc máy ảo.
    *   Load balancer trên cloud: Do các nhà cung cấp dịch vụ cloud cung cấp, các load balancer này được tích hợp vào hạ tầng cloud. Ví dụ gồm AWS Elastic Load Balancer, Google Cloud Load Balancing và Azure Load Balancer.
    *   Load balancer tầng 4 (Transport Layer): Hoạt động ở tầng giao vận (OSI tầng 4) và đưa ra quyết định chuyển tiếp dựa trên địa chỉ IP cùng cổng TCP/UDP.
    *   Load balancer tầng 7 (Application Layer): Hoạt động ở tầng ứng dụng (OSI tầng 7).
    *   Global Server Load Balancing (GSLB): Phân phối lưu lượng đến nhiều vị trí địa lý để tăng tính dự phòng và hiệu năng ở quy mô toàn cầu.
