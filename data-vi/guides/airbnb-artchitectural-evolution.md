---
title: 'Từ 0 đến 1,5 tỷ lượt khách: Quá trình tiến hoá kiến trúc của Airbnb'
description: 'Khám phá quá trình tiến hoá kiến trúc của Airbnb để phục vụ 1,5 tỷ lượt khách.'
image: 'https://assets.bytebytego.com/diagrams/0427-zero-to-1-5-billion-guests-airbnb-s-architectural-evolution.png'
createdAt: '2024-02-27'
draft: false
categories:
  - real-world-case-studies
tags:
  - Architecture
  - Microservices
---

![](https://assets.bytebytego.com/diagrams/0427-zero-to-1-5-billion-guests-airbnb-s-architectural-evolution.png)

Airbnb hoạt động tại hơn 200 quốc gia và đã giúp 4 triệu chủ nhà đón hơn 1,5 tỷ lượt khách trên khắp thế giới.

Điều gì vận hành Airbnb về mặt kỹ thuật?

Airbnb khởi đầu là một ứng dụng nguyên khối (monolith). Nó được xây dựng bằng Ruby-on-Rails và được gọi nội bộ là Monorail.

Monolith là một khối đơn tầng chịu trách nhiệm cả chức năng phía client lẫn server.

Tuy nhiên, khi Airbnb tăng trưởng siêu tốc, Monorail bắt đầu gặp vấn đề. Đây là lúc họ bắt đầu hành trình di chuyển từ monolith sang Service-Oriented Architecture (SOA).

Với Airbnb, SOA là một mạng lưới các dịch vụ liên kết lỏng, trong đó client gửi yêu cầu đến một gateway và gateway định tuyến các yêu cầu này đến nhiều dịch vụ và cơ sở dữ liệu.

Nhiều loại dịch vụ đã được xây dựng, như:

*   **Data Service:** Đây là tầng dưới cùng và đóng vai trò điểm vào cho mọi thao tác đọc và ghi trên các thực thể dữ liệu.
*   **Derived Data Service:** Các dịch vụ này đọc từ data service và áp dụng logic nghiệp vụ cơ bản.
*   **Middle Tier Service:** Quản lý logic nghiệp vụ quan trọng không phù hợp ở cấp data service hay derived data service.
*   **Presentation Service:** Tổng hợp dữ liệu từ tất cả các dịch vụ khác và cũng áp dụng một số logic nghiệp vụ riêng của frontend.

Sau khi di chuyển, Monorail bị loại bỏ và mọi thao tác đọc/ghi được chuyển sang các dịch vụ mới.
