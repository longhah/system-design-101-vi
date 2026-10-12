---
title: 'Cookie, Session, JWT và PASETO'
description: 'Khám phá cookie, session, JWT và PASETO trong xác thực hiện đại.'
image: "https://assets.bytebytego.com/diagrams/0155-cookies-vs-sessions-vs-jwt-vs-paseto.png"
createdAt: "2024-03-04"
draft: false
categories:
  - security
tags:
  - "Authentication"
  - "Security"
---

![](https://assets.bytebytego.com/diagrams/0155-cookies-vs-sessions-vs-jwt-vs-paseto.png)

Xác thực (authentication) đảm bảo chỉ người dùng được phép mới truy cập được tài nguyên của ứng dụng. Nó trả lời câu hỏi về danh tính người dùng, tức "Bạn là ai?"

Bức tranh xác thực hiện đại có nhiều cách tiếp cận: Cookie, Session, JWT và PASETO. Ý nghĩa của chúng:

## Cookie và Session

Cookie và session là cơ chế xác thực trong đó dữ liệu session được lưu trên server và được tham chiếu qua cookie phía client.

Session lý tưởng cho các ứng dụng cần kiểm soát chặt dữ liệu người dùng phía server. Nhược điểm là session có thể gặp thách thức về khả năng mở rộng trong hệ thống phân tán.

## JWT

JSON Web Token (JWT) là phương thức xác thực phi trạng thái, tự chứa, lưu toàn bộ dữ liệu người dùng trong token.

JWT có khả năng mở rộng cao nhưng cần xử lý cẩn thận để giảm nguy cơ bị đánh cắp token và quản lý thời hạn token.

## PASETO

Platform-Agnostic Security Tokens (PASETO) cải tiến JWT bằng cách áp đặt các mặc định mật mã mạnh hơn và loại bỏ các lỗ hổng về thuật toán.

PASETO đơn giản hoá việc triển khai token bằng cách tránh các rủi ro liên quan đến cấu hình sai.
