---
title: 'Hành trình của một tin nhắn Slack là gì?'
description: 'Khám phá hành trình của một tin nhắn Slack từ người gửi đến người nhận.'
image: 'https://assets.bytebytego.com/diagrams/0338-slack-message-journey.jpg'
createdAt: '2024-03-08'
draft: false
categories:
  - real-world-case-studies
tags:
  - System Design
  - Messaging
---

![](https://assets.bytebytego.com/diagrams/0338-slack-message-journey.jpg)

Trong một bài viết kỹ thuật gần đây, Slack giải thích cách framework nhắn tin thời gian thực của họ vận hành. Đây là tóm tắt ngắn của tôi:

Một tin nhắn Slack đi qua năm server quan trọng:

*   **WebApp:** định nghĩa API mà Slack client có thể dùng
*   **Admin Server (AS):** tìm đúng Channel Server bằng channel ID
*   **Channel Server (CS):** duy trì lịch sử của channel tin nhắn
*   **Gateway Server (GS):** triển khai ở mỗi khu vực địa lý. Duy trì đăng ký kênh WebSocket
*   **Envoy:** service proxy cho các ứng dụng cloud-native

*   Vì có quá nhiều channel, Channel Server (CS) dùng consistent hashing để phân bổ hàng triệu channel cho nhiều channel server.
*   Tin nhắn Slack được chuyển qua WebApp và Admin Server tới đúng Channel Server.
*   Thông qua Gate Server và Envoy (một proxy), Channel Server sẽ đẩy tin nhắn tới người nhận.
*   Người nhận tin nhắn dùng WebSocket, một cơ chế nhắn tin hai chiều, nên có thể nhận cập nhật theo thời gian thực.
