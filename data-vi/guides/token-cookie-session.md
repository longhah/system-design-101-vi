---
title: 'Token, Cookie, Session'
description: 'Hiểu về token, cookie và session trong quản lý danh tính người dùng.'
image: "https://assets.bytebytego.com/diagrams/0331-session-cookie-jwt.jpg"
createdAt: "2024-02-19"
draft: false
categories:
  - security
tags:
  - "Authentication"
  - "Authorization"
---

![Token, Cookie, Session](https://assets.bytebytego.com/diagrams/0331-session-cookie-jwt.jpg)

Session, cookie, JWT, token, SSO và OAuth 2.0 - chúng là gì?!

Những thuật ngữ này đều liên quan đến quản lý danh tính người dùng. Khi bạn đăng nhập vào một website, bạn khai báo bạn là ai (identification). Danh tính của bạn được xác minh (authentication), và bạn được cấp các quyền cần thiết (authorization). Nhiều giải pháp đã được đề xuất trong quá khứ, và danh sách vẫn tiếp tục dài thêm.

Từ đơn giản đến phức tạp, đây là cách tôi hiểu về quản lý danh tính người dùng:

## WWW-Authenticate

WWW-Authenticate là phương thức cơ bản nhất. Browser hỏi bạn username và password. Do không thể kiểm soát vòng đời đăng nhập, ngày nay nó ít được dùng.

## Session-Cookie

Session-cookie cho phép kiểm soát vòng đời đăng nhập tốt hơn. Server duy trì session storage, và browser giữ ID của session. Cookie thường chỉ hoạt động với browser và không thân thiện với ứng dụng di động.

## Token

Để giải quyết vấn đề tương thích, có thể dùng token. Client gửi token đến server, và server kiểm tra token. Nhược điểm là token cần được mã hoá và giải mã, việc này có thể tốn thời gian.

## JWT

JWT là một cách chuẩn để biểu diễn token. Thông tin này có thể được kiểm tra và tin cậy vì nó được ký số. Vì JWT chứa chữ ký, không cần lưu thông tin session ở phía server.

## SSO (Single Sign-On)

Dùng SSO (single sign-on), bạn chỉ cần đăng nhập một lần và có thể vào nhiều website. Nó dùng CAS (central authentication service) để duy trì thông tin xuyên site.

## OAuth 2.0

Dùng OAuth 2.0, bạn có thể cho phép một website truy cập thông tin của bạn trên một website khác.
