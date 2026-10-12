---
title: 'Kiến trúc microservice điển hình'
description: 'Khám phá kiến trúc microservice điển hình với các thành phần chính.'
image: "https://assets.bytebytego.com/diagrams/0396-typical-microservice-architecture.png"
createdAt: "2024-03-14"
draft: false
categories:
  - software-architecture
tags:
  - Microservices
  - Architecture
---

![](https://assets.bytebytego.com/diagrams/0396-typical-microservice-architecture.png)

Sơ đồ trên thể hiện một kiến trúc microservice điển hình.

## Các thành phần chính

*   **Load Balancer:** Phân phối lưu lượng đến cho nhiều backend service.

*   **CDN (Content Delivery Network):** CDN là nhóm server phân bố theo địa lý, lưu nội dung tĩnh để phân phối nhanh hơn. Client tìm nội dung ở CDN trước, rồi mới chuyển đến backend service.

*   **API Gateway:** Xử lý các yêu cầu đến và định tuyến chúng đến service liên quan. Nó trao đổi với identity provider và service discovery.

*   **Identity Provider:** Xử lý xác thực và phân quyền cho người dùng.

*   **Service Registry & Discovery:** Việc đăng ký và khám phá microservice diễn ra ở thành phần này, và API gateway tìm các service liên quan trong thành phần này để giao tiếp.

*   **Management:** Thành phần này chịu trách nhiệm giám sát các service.

*   **Microservices:** Microservice được thiết kế và triển khai theo các domain khác nhau. Mỗi domain có cơ sở dữ liệu riêng.
