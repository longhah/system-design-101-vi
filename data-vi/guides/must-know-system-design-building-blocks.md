---
title: 'Những khối xây dựng thiết kế hệ thống bắt buộc phải biết'
description: 'Những thành phần thiết kế hệ thống thiết yếu để xây dựng ứng dụng có khả năng mở rộng.'
image: "https://assets.bytebytego.com/diagrams/0285-must-know-system-design-building-blocks.png"
createdAt: "2024-02-11"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "system design"
  - "scalability"
---

![](https://assets.bytebytego.com/diagrams/0285-must-know-system-design-building-blocks.png)

Chúng được chia thành 6 nhóm chính

## Điện toán phân tán

*   Message queue phân tán hỗ trợ giao tiếp bất đồng bộ và tách rời các service

*   Cache phân tán cải thiện hiệu năng bằng cách lưu dữ liệu được truy cập thường xuyên trong bộ nhớ

*   Bộ lập lịch tác vụ phân tán quản lý và điều phối việc thực thi các tác vụ

## Khả năng mở rộng và hiệu năng

*   Việc mở rộng service giúp điều chỉnh năng lực của service để đáp ứng thay đổi về nhu cầu

*   CDN phân phối nội dung từ những vị trí gần hơn về mặt địa lý để cải thiện hiệu năng và giảm độ trễ.

*   Consistent hashing giảm thiểu việc ánh xạ lại khóa khi thêm hoặc bớt node

## Quản lý service

*   Service discovery cho phép các service tìm thấy và giao tiếp với nhau mà không cần hard-code vị trí mạng

## Mạng và giao tiếp

*   DNS chuyển đổi tên miền dễ đọc với con người thành địa chỉ IP

*   Load Balancer phân phối lưu lượng mạng đến trên nhiều server

*   API Gateway đóng vai trò điểm vào duy nhất cho một nhóm microservice

## Lưu trữ và quản lý dữ liệu

*   Cơ sở dữ liệu lưu trữ và quản lý dữ liệu có cấu trúc

*   Object storage giúp lưu những đối tượng phức tạp như hình ảnh, video và tài liệu

*   Sharding giúp phân vùng dữ liệu theo chiều ngang trên nhiều node

*   Replication giúp mở rộng cơ sở dữ liệu theo chiều ngang bằng cách sao chép dữ liệu tới nhiều node

## Khả năng quan sát và chịu lỗi

Nắm được trạng thái bên trong hệ thống thông qua metrics, logging và tracing.
