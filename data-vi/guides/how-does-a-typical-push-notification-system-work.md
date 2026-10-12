---
title: 'Hệ thống Push Notification điển hình hoạt động thế nào?'
description: 'Khám phá kiến trúc của hệ thống push notification điển hình.'
image: 'https://assets.bytebytego.com/diagrams/0042-design-a-notification-push-system.png'
createdAt: '2024-02-24'
draft: false
categories:
  - real-world-case-studies
tags:
  - System Design
  - Notifications
---

![](https://assets.bytebytego.com/diagrams/0042-design-a-notification-push-system.png)

Sơ đồ trên cho thấy kiến trúc của hệ thống thông báo bao phủ các kênh thông báo chính:

*   **Thông báo trong ứng dụng (In-App)**
*   **Thông báo email**
*   **Thông báo SMS và OTP**
*   **Đẩy lên mạng xã hội**

Hãy đi qua các bước.

*   Bước 1.1 và 1.2 - Các dịch vụ nghiệp vụ gửi thông báo đến notification gateway. Gateway xử lý được hai chế độ: một chế độ nhận mỗi lần một thông báo, chế độ kia nhận thông báo theo lô.
*   Bước 2, 2.1 và 2.2 - Notification gateway chuyển thông báo đến dịch vụ phân phối, nơi tin nhắn được xác thực, định dạng và lên lịch theo cấu hình. Kho mẫu thông báo cho phép người dùng định nghĩa trước định dạng tin nhắn. Kho tuỳ chọn kênh cho phép người dùng định nghĩa trước các kênh phân phối ưa thích.
*   Bước 3 - Thông báo sau đó được gửi đến các router, thường là message queue.
*   Bước 4 - Các channel service giao tiếp với nhiều kênh phân phối nội bộ và bên ngoài, gồm thông báo trong ứng dụng, gửi email, gửi SMS và ứng dụng mạng xã hội.
*   Bước 5 và 6 - Các metric phân phối được ghi nhận bởi dịch vụ theo dõi và phân tích thông báo, nơi đội vận hành có thể xem báo cáo phân tích và cải thiện trải nghiệm người dùng.
