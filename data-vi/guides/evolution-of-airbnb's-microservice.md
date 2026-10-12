---
title: 'Quá trình tiến hoá kiến trúc microservice của Airbnb'
description: 'Khám phá chi tiết quá trình tiến hoá kiến trúc microservice của Airbnb.'
image: 'https://assets.bytebytego.com/diagrams/0014-airbnb-arch.jpg'
createdAt: '2024-03-05'
draft: false
categories:
  - real-world-case-studies
tags:
  - Microservices
  - Architecture
---

[![](https://assets.bytebytego.com/diagrams/0014-airbnb-arch.jpg)](https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fbucketeer-e05bbc84-baa3-437e-9518-adb32be77984.s3.amazonaws.com%2Fpublic%2Fimages%2F7c90c105-a6bf-46f4-b896-73390fcfe60b_3396x1839.jpeg)

Kiến trúc microservice của Airbnb trải qua 3 giai đoạn chính. Bài này dựa trên buổi nói chuyện công nghệ của Jessica Tai.

**Monolith** (2008 - 2017)

Airbnb khởi đầu là một marketplace đơn giản cho chủ nhà và khách. Nó được xây dựng trong một ứng dụng Ruby on Rails - monolith.

**Thách thức là gì?**

*   Quyền sở hữu của các nhóm không rõ ràng + code không có chủ
*   Triển khai chậm

**Microservices** (2017 - 2020)

Microservice nhằm giải quyết các thách thức đó. Trong kiến trúc microservice, các dịch vụ chính gồm:

*   Dịch vụ lấy dữ liệu
*   Dịch vụ dữ liệu logic nghiệp vụ
*   Dịch vụ write workflow
*   Dịch vụ tổng hợp UI
*   Mỗi dịch vụ có một nhóm sở hữu

**Thách thức là gì?**

Hàng trăm dịch vụ và phụ thuộc khiến con người khó quản lý.

**Micro + macroservices** (2020 - nay)

Đây là điều Airbnb đang làm hiện nay. Mô hình lai giữa micro và macroservice tập trung vào việc thống nhất các API.

Tham khảo: [The Human Side of Airbnb's Microservice Architecture](https://www.infoq.com/presentations/airbnb-culture-soa/)
