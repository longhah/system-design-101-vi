---
title: 'SSO (Single Sign-On) là gì?'
description: 'Tìm hiểu về Single Sign-On (SSO) và cách nó đơn giản hoá xác thực người dùng.'
image: "https://assets.bytebytego.com/diagrams/0342-how-does-sso-work.jpeg"
createdAt: "2024-03-12"
draft: false
categories:
  - security
tags:
  - "authentication"
  - "SSO"
---

![](https://assets.bytebytego.com/diagrams/0342-how-does-sso-work.jpeg)

Một người bạn gần đây vừa trải qua cảm giác khó chịu khi bị đăng xuất khỏi hàng loạt website họ dùng hằng ngày. Sự việc này quen thuộc với hàng triệu người dùng web và việc khắc phục khá phiền phức. Nó có thể liên quan đến việc cố nhớ nhiều mật khẩu đã quên từ lâu, hoặc gõ tên thú cưng thời thơ ấu để trả lời câu hỏi bảo mật. SSO loại bỏ sự bất tiện này và làm cuộc sống trực tuyến tốt đẹp hơn. Nhưng nó hoạt động thế nào?

Về cơ bản, Single Sign-On (SSO) là một cơ chế xác thực. Nó cho phép người dùng đăng nhập vào nhiều hệ thống khác nhau bằng một ID duy nhất.

Sơ đồ dưới đây minh hoạ cách SSO hoạt động.

## SSO hoạt động thế nào

Bước 1: Người dùng truy cập Gmail hoặc bất kỳ dịch vụ email nào. Gmail thấy người dùng chưa đăng nhập nên chuyển hướng họ đến server xác thực SSO, nơi cũng thấy người dùng chưa đăng nhập. Kết quả là người dùng được chuyển đến trang đăng nhập SSO, nơi họ nhập thông tin đăng nhập.

Bước 2-3: Server xác thực SSO kiểm tra thông tin, tạo global session cho người dùng và tạo một token.

Bước 4-7: Gmail xác thực token tại server xác thực SSO. Server xác thực ghi nhận hệ thống Gmail và trả về "valid". Gmail trả tài nguyên được bảo vệ cho người dùng.

Bước 8: Từ Gmail, người dùng chuyển sang một website khác của Google, ví dụ YouTube.

Bước 9-10: YouTube thấy người dùng chưa đăng nhập và yêu cầu xác thực. Server xác thực SSO thấy người dùng đã đăng nhập và trả về token.

Bước 11-14: YouTube xác thực token tại server xác thực SSO. Server xác thực ghi nhận hệ thống YouTube và trả về "valid". YouTube trả tài nguyên được bảo vệ cho người dùng.

Quá trình hoàn tất và người dùng lấy lại quyền truy cập vào tài khoản của mình.
