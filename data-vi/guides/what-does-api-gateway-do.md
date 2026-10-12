---
title: 'API gateway làm gì?'
description: 'Khám phá chức năng và lợi ích của việc dùng API gateway trong microservice.'
image: 'https://assets.bytebytego.com/diagrams/0072-what-does-api-gateway-do.png'
createdAt: '2024-03-07'
draft: false
categories:
  - api-web-development
tags:
  - API Gateway
  - Microservices
---

![](https://assets.bytebytego.com/diagrams/0072-what-does-api-gateway-do.png)

Sơ đồ trên thể hiện chi tiết.

**Bước 1** - Client gửi HTTP request đến API gateway.

**Bước 2** - API gateway phân tích cú pháp và kiểm tra các thuộc tính trong HTTP request.

**Bước 3** - API gateway thực hiện kiểm tra allow-list/deny-list.

**Bước 4** - API gateway trao đổi với identity provider để xác thực và phân quyền.

**Bước 5** - Các quy tắc rate limiting được áp dụng cho yêu cầu. Nếu vượt giới hạn, yêu cầu bị từ chối.

**Bước 6 và 7** - Sau khi yêu cầu đã qua các kiểm tra cơ bản, API gateway tìm service liên quan để định tuyến bằng cách khớp đường dẫn.

**Bước 8** - API gateway chuyển đổi yêu cầu sang giao thức phù hợp rồi gửi đến backend microservice.

**Bước 9-12** - API gateway có thể xử lý lỗi đúng cách và đối phó với sự cố nếu lỗi cần thời gian phục hồi lâu hơn (circuit break). Nó cũng có thể tận dụng ELK (Elastic-Logstash-Kibana) stack cho logging và monitoring. Đôi khi chúng ta cache dữ liệu trong API gateway.
