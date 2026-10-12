---
title: 'Xác thực dựa trên session vs JWT'
description: 'Hiểu những khác biệt chính giữa xác thực session và JWT.'
image: "https://assets.bytebytego.com/diagrams/0333-what-s-the-difference-between-session-based-authentication-and-jwts.png"
createdAt: "2024-02-28"
draft: false
categories:
  - security
tags:
  - "Authentication"
  - "JWT"
---

![](https://assets.bytebytego.com/diagrams/0333-what-s-the_difference-between-session-based-authentication-and-jwts.png)

Dưới đây là phân tích đơn giản cho cả hai cách tiếp cận:

## Xác thực dựa trên session

Với cách này, bạn lưu thông tin session trong cơ sở dữ liệu hoặc session store rồi đưa cho người dùng một session ID.

Hãy coi nó như việc hành khách chỉ nhận Ticket ID của chuyến bay còn mọi chi tiết khác được lưu trong cơ sở dữ liệu của hãng hàng không.

Cách hoạt động:

*   Người dùng gửi yêu cầu đăng nhập và ứng dụng frontend chuyển yêu cầu đến backend server.
*   Backend tạo một session bằng khoá bí mật và lưu dữ liệu vào session storage.
*   Server gửi cookie chứa session ID duy nhất về cho client.
*   Người dùng tạo yêu cầu mới và trình duyệt gửi session ID kèm theo yêu cầu.
*   Server xác thực người dùng bằng session ID.

## Xác thực dựa trên JWT

Với cách tiếp cận JWT, bạn không lưu thông tin session trong session store.

Toàn bộ thông tin nằm ngay trong token.

Hãy coi nó như việc nhận vé máy bay kèm tất cả chi tiết trên vé nhưng đã được mã hoá.

Cách hoạt động:

*   Người dùng gửi yêu cầu đăng nhập và nó đi đến backend server.
*   Server xác minh thông tin đăng nhập và phát hành JWT. JWT được ký bằng khoá riêng và không cần session storage.
*   JWT được truyền cho client, dưới dạng cookie hoặc trong body của response. Cả hai cách đều có ưu nhược điểm nhưng chúng ta chọn cách dùng cookie.
*   Với mọi yêu cầu tiếp theo, trình duyệt gửi cookie chứa JWT.
*   Server xác minh JWT bằng khoá bí mật và trích xuất thông tin người dùng.
