---
title: 'Load balancer vs API gateway'
description: 'Khám phá những khác biệt chính giữa load balancer và API gateway.'
image: 'https://assets.bytebytego.com/diagrams/0252-lb-api-gateway.png'
createdAt: '2024-02-11'
draft: false
categories:
  - api-web-development
tags:
  - API Gateway
  - Load Balancer
---

![](https://assets.bytebytego.com/diagrams/0252-lb-api-gateway.png)

Trước tiên, hãy làm rõ một vài khái niệm trước khi bàn về sự khác biệt.

*   NLB (Network Load Balancer) thường được triển khai trước API gateway, xử lý định tuyến lưu lượng dựa trên IP. Nó không phân tích cú pháp HTTP request.
*   ALB (Application Load Balancer) định tuyến yêu cầu dựa trên HTTP header hoặc URL nên có thể cung cấp các quy tắc định tuyến phong phú hơn. Chúng ta có thể chọn load balancer dựa trên yêu cầu định tuyến. Với service đơn giản, quy mô nhỏ, một load balancer là đủ.
*   API gateway thực hiện tác vụ ở tầng ứng dụng nhiều hơn. Do đó nó có trách nhiệm khác với load balancer.

Sơ đồ trên thể hiện chi tiết. Thường thì chúng được dùng kết hợp để mang lại kiến trúc dễ mở rộng và an toàn cho các ứng dụng web hiện đại.

Phương án a: ALB được dùng để phân phối yêu cầu đến các service khác nhau. Do các service tự triển khai giới hạn tốc độ, xác thực, v.v., cách này linh hoạt hơn nhưng cần nhiều công sức hơn ở tầng service.

Phương án b: API gateway đảm nhận xác thực, rate limiting, caching, v.v., nên ít việc hơn ở tầng service. Tuy nhiên, phương án này kém linh hoạt hơn so với cách dùng ALB.
