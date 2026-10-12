---
title: 'Short/long polling, SSE, WebSocket'
description: 'Khám phá cập nhật web thời gian thực: polling, SSE và WebSocket.'
image: 'https://assets.bytebytego.com/diagrams/0337-short-long-polling-sse-websocket.jpeg'
createdAt: '2024-01-25'
draft: false
categories:
  - api-web-development
tags:
  - WebSockets
  - SSE
---

![](https://assets.bytebytego.com/diagrams/0337-short-long-polling-sse-websocket.jpeg)

Một HTTP server không thể tự động khởi tạo kết nối đến browser. Kết quả là web browser phải là bên khởi tạo. Vậy chúng ta nên làm gì tiếp theo để nhận cập nhật thời gian thực từ HTTP server?

Cả web browser và HTTP server đều có thể chịu trách nhiệm cho việc này.

*   **Web browser làm phần việc nặng**: short polling hoặc long polling. Với short polling, browser sẽ thử lại cho đến khi nhận được dữ liệu mới nhất. Với long polling, HTTP server không trả kết quả cho đến khi dữ liệu mới đã đến.
*   **HTTP server và web browser hợp tác**: WebSocket hoặc SSE (server-sent event). Trong cả hai trường hợp, HTTP server có thể gửi trực tiếp dữ liệu mới nhất đến browser sau khi kết nối được thiết lập. Khác biệt là SSE là một chiều, nên browser không thể gửi request mới đến server, trong khi WebSocket là song công hoàn toàn, nên browser có thể tiếp tục gửi các request mới.
