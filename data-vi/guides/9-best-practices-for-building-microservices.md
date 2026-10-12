---
title: '9 thực hành tốt nhất khi xây dựng microservices'
description: 'Các thực hành tốt nhất để xây dựng hệ thống microservices vững chắc và có khả năng mở rộng.'
image: "https://assets.bytebytego.com/diagrams/0019-9-best-practices-for-building-microservices.png"
createdAt: '2024-03-05'
draft: false
categories:
  - software-architecture
tags:
  - "Microservices"
  - "Architecture"
---

![](https://assets.bytebytego.com/diagrams/0019-9-best-practices-for-building-microservices.png)

Xây dựng hệ thống bằng microservices cực kỳ khó nếu bạn không tuân theo một số nguyên tắc vững chắc.

## 1. Thiết kế để chịu lỗi

Một hệ thống phân tán dùng microservices chắc chắn sẽ có lỗi.

Bạn phải thiết kế hệ thống để chịu được lỗi ở nhiều cấp như hạ tầng, cơ sở dữ liệu và từng dịch vụ riêng lẻ. Dùng circuit breaker, bulkhead hoặc các phương pháp suy giảm nhẹ nhàng (graceful degradation) để xử lý lỗi.

## 2. Xây dựng các dịch vụ nhỏ

Một microservice không nên làm nhiều việc cùng lúc.

Một microservice tốt được thiết kế để làm tốt một việc.

## 3. Dùng giao thức nhẹ để giao tiếp

Giao tiếp là cốt lõi của hệ thống phân tán.

Các microservice phải giao tiếp với nhau bằng giao thức nhẹ. Các lựa chọn gồm REST, gRPC hoặc message broker.

## 4. Triển khai service discovery

Để giao tiếp với nhau, các microservice cần tìm thấy nhau trên mạng.

Triển khai service discovery bằng các công cụ như Consul, Eureka hoặc Kubernetes Services.

## 5. Quyền sở hữu dữ liệu

Trong microservices, dữ liệu nên do từng dịch vụ sở hữu và quản lý.

Mục tiêu là giảm sự phụ thuộc giữa các dịch vụ để chúng có thể phát triển độc lập.

## 6. Dùng các mẫu chống chịu (resiliency pattern)

Triển khai các resiliency pattern cụ thể để cải thiện tính sẵn sàng của dịch vụ.

Ví dụ: chính sách thử lại (retry), caching và giới hạn tần suất (rate limiting).

## 7. Bảo mật ở mọi cấp

Trong hệ thống dựa trên microservices, bề mặt tấn công khá lớn. Bạn phải triển khai bảo mật ở mọi cấp của đường giao tiếp giữa các dịch vụ.

## 8. Logging tập trung

Log rất quan trọng để tìm ra vấn đề trong hệ thống. Với nhiều dịch vụ, chúng càng trở nên then chốt.

## 9. Dùng kỹ thuật container hoá

Để triển khai microservices theo cách cô lập, hãy dùng kỹ thuật container hoá.

Các công cụ như Docker và Kubernetes giúp ích vì chúng được tạo ra để đơn giản hoá việc mở rộng và triển khai microservice.
