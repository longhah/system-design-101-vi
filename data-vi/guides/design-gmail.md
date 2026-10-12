---
title: 'Thiết kế Gmail'
description: 'Khám phá thiết kế của Gmail: từ gửi đến nhận email.'
image: "https://assets.bytebytego.com/diagrams/0184-email.jpg"
createdAt: "2024-03-01"
draft: false
categories:
  - how-it-works
tags:
  - "Email"
  - "System Design"
---

![](https://assets.bytebytego.com/diagrams/0184-email.jpg)

Một hình ảnh đáng giá hơn ngàn lời. Trong bài này, ta sẽ xem điều gì xảy ra khi Alice gửi email cho Bob.

## Gửi email: Hướng dẫn từng bước

1.  Alice đăng nhập vào ứng dụng Outlook, soạn email và nhấn "gửi". Email được gửi đến máy chủ mail của Outlook. Giao thức giao tiếp giữa ứng dụng Outlook và mail server là SMTP.

2.  Mail server của Outlook truy vấn DNS (không hiện trong sơ đồ) để tìm địa chỉ SMTP server của người nhận. Ở đây là SMTP server của Gmail. Tiếp theo, nó chuyển email tới mail server của Gmail. Giao thức giao tiếp giữa các mail server là SMTP.

3.  Server Gmail lưu email và cho phép Bob, người nhận, truy cập.

4.  Ứng dụng Gmail lấy email mới qua IMAP/POP server khi Bob đăng nhập vào Gmail.
