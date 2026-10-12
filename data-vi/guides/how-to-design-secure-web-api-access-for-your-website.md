---
title: 'Cách thiết kế truy cập Web API an toàn'
description: 'Tìm hiểu cách thiết kế truy cập web API an toàn cho website của bạn.'
image: 'https://assets.bytebytego.com/diagrams/0325-secure-api.png'
createdAt: '2024-03-06'
draft: false
categories:
  - api-web-development
tags:
  - API Security
  - Authentication
---

![](https://assets.bytebytego.com/diagrams/0325-secure-api.png)

Khi mở truy cập web API cho người dùng, ta cần đảm bảo mỗi lời gọi API đều được xác thực. Nghĩa là người dùng phải đúng là người mà họ khai báo.

Trong bài viết này, chúng ta khám phá hai cách phổ biến:

*   Xác thực dựa trên token
*   Xác thực HMAC (Hash-based Message Authentication Code)

Sơ đồ trên minh hoạ cách chúng hoạt động.

**Dựa trên token**

Bước 1 - người dùng nhập mật khẩu vào client, và client gửi mật khẩu đến Authentication Server.

Bước 2 - Authentication Server xác thực thông tin đăng nhập và sinh một token có thời hạn.

Bước 3 và 4 - giờ client có thể gửi request truy cập tài nguyên server với token trong HTTP header. Quyền truy cập này còn hiệu lực cho đến khi token hết hạn.

**Dựa trên HMAC**

Cơ chế này sinh một Message Authentication Code (chữ ký) bằng cách dùng một hàm băm (SHA256 hoặc MD5).

Bước 1 và 2 - server sinh hai khoá, một là Public APP ID (public key) và một là API Key (private key).

Bước 3 - giờ ta sinh một chữ ký HMAC ở phía client (hmac A). Chữ ký này được sinh từ tập thuộc tính liệt kê trong sơ đồ.

Bước 4 - client gửi request truy cập tài nguyên server với hmac A trong HTTP header.

Bước 5 - server nhận request chứa dữ liệu request và header xác thực. Nó trích xuất các thuộc tính cần thiết từ request và dùng API key lưu ở phía server để sinh một chữ ký (hmac B.)

Bước 6 và 7 - server so sánh hmac A (sinh ở phía client) và hmac B (sinh ở phía server). Nếu chúng khớp, tài nguyên được yêu cầu sẽ được trả về cho client.
