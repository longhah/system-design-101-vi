---
title: 'Session, Cookie, JWT, Token, SSO và OAuth 2.0 được giải thích'
description: 'Hiểu về session, cookie, JWT, SSO và OAuth 2.0 trong một sơ đồ.'
image: "https://assets.bytebytego.com/diagrams/0152-cookies-session-jwt.png"
createdAt: "2024-03-14"
draft: false
categories:
  - security
tags:
  - "Authentication"
  - "Authorization"
---

![](https://assets.bytebytego.com/diagrams/0152-cookies-session-jwt.png)

Khi bạn đăng nhập vào một website, danh tính của bạn cần được quản lý. Dưới đây là cách các giải pháp khác nhau hoạt động:

*   **Session** - Server lưu danh tính của bạn và cấp cho browser một cookie chứa session ID. Điều này cho phép server theo dõi trạng thái đăng nhập. Nhưng cookie hoạt động không tốt trên nhiều thiết bị.

*   **Token** - Danh tính của bạn được mã hoá vào một token gửi đến browser. Browser gửi token này trong các request sau đó để xác thực. Không cần lưu session trên server. Nhưng token cần được mã hoá/giải mã.

*   **JWT** - JSON Web Token chuẩn hoá token danh tính bằng chữ ký số để tạo niềm tin. Chữ ký nằm trong token nên không cần session trên server.

*   **SSO** - Single Sign On dùng một dịch vụ xác thực trung tâm. Điều này cho phép một lần đăng nhập dùng được cho nhiều site.

*   **OAuth2** - Cho phép một site truy cập có giới hạn vào dữ liệu của bạn trên một site khác, mà không phải tiết lộ mật khẩu.

*   **QR Code** - Mã hoá một token ngẫu nhiên vào mã QR để đăng nhập trên di động. Quét mã sẽ đăng nhập bạn mà không cần gõ mật khẩu.
