---
title: 'Cookie vs session'
description: 'Khám phá những khác biệt chính giữa cookie và session trong phát triển web.'
image: "https://assets.bytebytego.com/diagrams/0154-cookies-vs-session.png"
createdAt: "2024-02-17"
draft: false
categories:
  - security
tags:
  - "cookies"
  - "sessions"
---

![](https://assets.bytebytego.com/diagrams/0154-cookies-vs-session.png)

Cookie và session đều được dùng để mang thông tin người dùng qua các HTTP request, bao gồm trạng thái đăng nhập, quyền của người dùng, v.v.

## Cookie

Cookie thường có giới hạn kích thước (4KB). Chúng mang những mẩu thông tin nhỏ và được lưu trên thiết bị của người dùng. Cookie được gửi kèm trong mỗi yêu cầu tiếp theo của người dùng. Người dùng có thể chọn chặn cookie trong trình duyệt.

## Session

Khác với cookie, session được tạo và lưu ở phía server. Thường có một session ID duy nhất được tạo trên server, gắn với một phiên người dùng cụ thể. Session ID này được trả về phía client trong một cookie. Session có thể chứa lượng dữ liệu lớn hơn. Vì dữ liệu session không được client truy cập trực tiếp, session mang lại bảo mật cao hơn.
