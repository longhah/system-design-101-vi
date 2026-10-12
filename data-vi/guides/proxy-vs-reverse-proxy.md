---
title: 'Proxy vs Reverse Proxy'
description: 'Hiểu sự khác biệt giữa forward proxy và reverse proxy.'
image: 'https://assets.bytebytego.com/diagrams/0196-forward-proxy-vs-reverse-proxy.png'
createdAt: '2024-03-01'
draft: false
categories:
  - api-web-development
tags:
  - Networking
  - Security
---

![](https://assets.bytebytego.com/diagrams/0196-forward-proxy-vs-reverse-proxy.png)

Forward proxy là một server nằm giữa thiết bị người dùng và internet. Forward proxy thường được dùng để:

*   **Bảo vệ client**
*   **Tránh các hạn chế duyệt web**
*   **Chặn truy cập vào một số nội dung nhất định**

Reverse proxy là một server nhận request từ client, chuyển tiếp request đến các web server, và trả kết quả về cho client như thể proxy server đã xử lý request đó. Reverse proxy phù hợp cho:

*   **Bảo vệ server**
*   **Cân bằng tải**
*   **Cache nội dung tĩnh**
*   **Mã hoá và giải mã giao tiếp SSL**
