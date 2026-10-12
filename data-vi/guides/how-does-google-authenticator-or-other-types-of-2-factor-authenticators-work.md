---
title: 'Google Authenticator hoạt động thế nào'
description: 'Khám phá cơ chế của Google Authenticator và xác thực hai yếu tố.'
image: "https://assets.bytebytego.com/diagrams/0079-authenticator.jpg"
createdAt: "2024-03-07"
draft: false
categories:
  - security
tags:
  - "2FA"
  - "Authentication"
---

![Authenticator](https://assets.bytebytego.com/diagrams/0079-authenticator.jpg)

Google Authenticator thường được dùng để đăng nhập tài khoản khi bật xác thực hai yếu tố. Làm sao nó đảm bảo an toàn?

Google Authenticator là ứng dụng authenticator dựa trên phần mềm, triển khai dịch vụ xác minh hai bước. Sơ đồ dưới đây trình bày chi tiết.

Có hai giai đoạn:

*   Giai đoạn 1 - Người dùng bật xác minh hai bước của Google

*   Giai đoạn 2 - Người dùng dùng authenticator để đăng nhập, v.v.

Hãy cùng xem các giai đoạn này.

## Giai đoạn 1

Bước 1 và 2: Bob mở trang web để bật xác minh hai bước. Front end yêu cầu một secret key. Dịch vụ xác thực sinh secret key cho Bob và lưu vào database.

Bước 3: Dịch vụ xác thực trả về một URI cho frontend. URI gồm key issuer, username và secret key. URI được hiển thị dưới dạng mã QR trên trang web.

Bước 4: Bob sau đó dùng Google Authenticator quét mã QR được tạo. Secret key được lưu trong authenticator.

## Giai đoạn 2

Bước 1 và 2: Bob muốn đăng nhập một website có xác minh hai bước của Google. Để làm vậy, anh cần mật khẩu. Cứ mỗi 30 giây, Google Authenticator sinh một mật khẩu gồm 6 chữ số bằng thuật toán TOTP (Time-based One Time Password). Bob dùng mật khẩu này để vào website.

Bước 3 và 4: Frontend gửi mật khẩu Bob nhập đến backend để xác thực. Dịch vụ xác thực đọc secret key từ database và sinh mật khẩu 6 chữ số bằng cùng thuật toán TOTP như phía client.

Bước 5: Dịch vụ xác thực so sánh hai mật khẩu do client và server sinh ra, rồi trả kết quả so sánh về frontend. Bob chỉ có thể tiếp tục đăng nhập nếu hai mật khẩu khớp nhau.

### Cơ chế xác thực này có an toàn không?

Secret key có thể bị người khác lấy được không?

Ta cần đảm bảo secret key được truyền bằng HTTPS. Client authenticator và database đều lưu secret key, và ta cần đảm bảo các secret key được mã hoá.

Mật khẩu 6 chữ số có thể bị hacker đoán ra không?

Không. Mật khẩu có 6 chữ số, nên mật khẩu sinh ra có 1 triệu tổ hợp tiềm năng. Hơn nữa, mật khẩu thay đổi mỗi 30 giây. Nếu hacker muốn đoán ra mật khẩu trong 30 giây, họ phải nhập 30.000 tổ hợp mỗi giây.
