---
title: 'REST API vs. GraphQL'
description: 'Khám phá sự khác biệt giữa REST API và GraphQL trong thiết kế API.'
image: 'https://assets.bytebytego.com/diagrams/0036-rest-vs-graphql.png'
createdAt: '2024-03-11'
draft: false
categories:
  - api-web-development
tags:
  - API
  - GraphQL
---

![](https://assets.bytebytego.com/diagrams/0036-rest-vs-graphql.png)

Khi nói đến thiết kế API, REST và GraphQL đều có điểm mạnh và điểm yếu riêng.

**REST**

*   Dùng các HTTP method chuẩn như GET, POST, PUT, DELETE cho các thao tác CRUD.
*   Hoạt động tốt khi bạn cần giao diện đơn giản, đồng nhất giữa các service/ứng dụng riêng biệt.
*   Các chiến lược cache khá đơn giản để triển khai.
*   Nhược điểm là có thể cần nhiều roundtrip để tập hợp dữ liệu liên quan từ các endpoint riêng biệt.

**GraphQL**

*   Cung cấp một endpoint duy nhất để client truy vấn chính xác dữ liệu mình cần.
*   Client chỉ định chính xác các field cần thiết trong các truy vấn lồng nhau, và server trả về payload tối ưu chỉ chứa những field đó.
*   Hỗ trợ Mutation để sửa đổi dữ liệu và Subscription cho thông báo thời gian thực.
*   Rất tốt cho việc tổng hợp dữ liệu từ nhiều nguồn và hoạt động tốt với các yêu cầu frontend thay đổi nhanh.
*   Tuy nhiên, nó chuyển độ phức tạp sang phía client và có thể cho phép các truy vấn lạm dụng nếu không được bảo vệ đúng cách.
*   Các chiến lược cache có thể phức tạp hơn REST.

Lựa chọn tốt nhất giữa REST và GraphQL phụ thuộc vào yêu cầu cụ thể của ứng dụng và đội phát triển. GraphQL phù hợp với nhu cầu frontend phức tạp hoặc thay đổi thường xuyên, trong khi REST phù hợp với các ứng dụng ưu tiên contract đơn giản và nhất quán.
