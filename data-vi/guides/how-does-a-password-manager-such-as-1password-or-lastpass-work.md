---
title: 'Trình quản lý mật khẩu hoạt động thế nào'
description: 'Tìm hiểu cách trình quản lý mật khẩu như 1Password và LastPass giữ mật khẩu an toàn.'
image: "https://assets.bytebytego.com/diagrams/0297-password-manager.png"
createdAt: "2024-02-14"
draft: false
categories:
  - security
tags:
  - "security"
  - "passwords"
---

![](https://assets.bytebytego.com/diagrams/0297-password-manager.png)

Nó giữ mật khẩu của ta an toàn bằng cách nào?

Sơ đồ dưới đây cho thấy cách một trình quản lý mật khẩu điển hình hoạt động.

Trình quản lý mật khẩu tạo và lưu mật khẩu cho ta. Ta có thể dùng nó qua ứng dụng, tiện ích mở rộng trình duyệt hoặc dòng lệnh.

Trình quản lý mật khẩu không chỉ lưu mật khẩu cho cá nhân mà còn hỗ trợ quản lý mật khẩu cho nhóm trong doanh nghiệp nhỏ và tập đoàn lớn.

Hãy đi qua các bước.

## Bước 1

Khi đăng ký trình quản lý mật khẩu, ta nhập địa chỉ email và đặt mật khẩu tài khoản. Trình quản lý mật khẩu tạo một secret key cho ta. 3 trường này được dùng để tạo MUK (Master Unlock Key) và SRP-X bằng thuật toán 2SKD. MUK dùng để giải mã các vault lưu mật khẩu. Lưu ý secret key được lưu cục bộ và sẽ không được gửi đến phía server của trình quản lý mật khẩu.

## Bước 2

MUK tạo ở Bước 1 được dùng để tạo MP key đã mã hoá của keyset chính.

## Bước 3-5

MP key sau đó dùng để tạo private key, có thể dùng để tạo các khoá AES trong các keyset khác. Private key cũng dùng để tạo vault key. Vault lưu một tập các mục cho ta ở phía server. Các mục có thể là mật khẩu, ghi chú, v.v.

## Bước 6

Vault key được dùng để mã hoá các mục trong vault.

Do quy trình phức tạp, trình quản lý mật khẩu không có cách nào biết các mật khẩu đã mã hoá. Ta chỉ cần nhớ một mật khẩu tài khoản, và trình quản lý mật khẩu sẽ nhớ phần còn lại.
