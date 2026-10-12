---
title: 'Netflix mở rộng push messaging như thế nào'
description: 'Khám phá cách Netflix mở rộng push messaging cho hàng triệu thiết bị.'
image: 'https://assets.bytebytego.com/diagrams/0291-netflix-pn.png'
createdAt: '2024-02-28'
draft: false
categories:
  - real-world-case-studies
tags:
  - System Design
  - Push Notifications
---

Bài viết này dựa trên một bài đăng trên blog kỹ thuật của Netflix. Đây là cách tôi hiểu về hệ thống của gã khổng lồ streaming trực tuyến này.

![](https://assets.bytebytego.com/diagrams/0291-netflix-pn.png)

**Yêu cầu & quy mô**

*   220 triệu người dùng
*   Gần như thời gian thực
*   Hệ thống backend cần gửi thông báo đến nhiều loại client khác nhau
*   Client được hỗ trợ: iOS, Android, smart TV, Roku, Amazon FireStick, trình duyệt web

**Vòng đời của một push notification**

1.  Sự kiện push notification được kích hoạt bởi đồng hồ, hành động người dùng hoặc bởi các hệ thống.
2.  Sự kiện được gửi đến event management engine.
3.  Event management engine lắng nghe các sự kiện cụ thể và chuyển tiếp sự kiện đến các queue khác nhau. Các queue được đổ đầy theo quy tắc chuyển tiếp sự kiện dựa trên mức ưu tiên.
4.  "Event priority-based processing cluster" xử lý sự kiện và sinh dữ liệu push notification cho thiết bị.
5.  Một database Cassandra được dùng để lưu dữ liệu thông báo.
6.  Push notification được gửi đến các hệ thống outbound messaging.
7.  Với Android, FCM được dùng để gửi push notification. Với thiết bị Apple, APNs được dùng. Với web, TV và các thiết bị streaming khác, giải pháp tự phát triển của Netflix tên là 'Zuul Push' được dùng.
