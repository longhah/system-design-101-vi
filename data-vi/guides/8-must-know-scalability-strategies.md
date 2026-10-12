---
title: '8 chiến lược mở rộng hệ thống phải biết'
description: 'Khám phá 8 chiến lược thiết yếu để mở rộng hệ thống hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0013-8-must-know-strategies-to-scale-your-system.png"
createdAt: "2024-01-27"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Scalability"
  - "System Design"
---

Amazon, Netflix và Uber có điểm gì chung? Họ cực kỳ giỏi mở rộng hệ thống mỗi khi cần.

![](https://assets.bytebytego.com/diagrams/0013-8-must-know-strategies-to-scale-your-system.png)

Dưới đây là 8 chiến lược mở rộng hệ thống phải biết.

*   Stateless Services (Dịch vụ phi trạng thái)

    Thiết kế dịch vụ phi trạng thái vì chúng không phụ thuộc vào dữ liệu riêng của từng máy chủ nên dễ mở rộng hơn.

*   Horizontal Scaling (Mở rộng ngang)

    Thêm máy chủ để chia sẻ khối lượng công việc.

*   Load Balancing (Cân bằng tải)

    Dùng load balancer để phân phối đều các yêu cầu đến trên nhiều máy chủ.

*   Auto Scaling (Tự động mở rộng)

    Áp dụng chính sách auto-scaling để điều chỉnh tài nguyên theo lưu lượng thời gian thực.

*   Caching

    Dùng caching để giảm tải cho cơ sở dữ liệu và xử lý các yêu cầu lặp lại ở quy mô lớn.

*   Database Replication

    Sao chép dữ liệu qua nhiều node để mở rộng thao tác đọc đồng thời tăng tính dự phòng.

*   Database Sharding

    Phân tán dữ liệu trên nhiều instance để mở rộng cả ghi lẫn đọc.

*   Async Processing (Xử lý bất đồng bộ)

    Chuyển các tác vụ tốn thời gian và tài nguyên sang worker nền bằng xử lý bất đồng bộ để mở rộng khả năng đón yêu cầu mới.
