---
title: 'Giải thích OAuth 2.0 bằng những từ ngữ đơn giản'
description: 'Tìm hiểu về OAuth 2.0, một framework an toàn cho tương tác giữa các ứng dụng.'
image: "https://assets.bytebytego.com/diagrams/0111-what-is-oauth.png"
createdAt: "2024-03-16"
draft: false
categories:
  - security
tags:
  - "OAuth 2.0"
  - "Authentication"
---

![](https://assets.bytebytego.com/diagrams/0111-what-is-oauth.png)

OAuth 2.0 là một framework mạnh mẽ và an toàn cho phép các ứng dụng khác nhau tương tác với nhau một cách an toàn thay mặt người dùng mà không cần chia sẻ thông tin xác thực nhạy cảm.

Các thực thể tham gia OAuth gồm Người dùng (User), Server và Nhà cung cấp danh tính (Identity Provider - IDP).

## Token OAuth có thể làm được gì?

Khi dùng OAuth, bạn nhận được một token OAuth đại diện cho danh tính và quyền của bạn. Token này có thể làm một vài việc quan trọng:

*   Đăng nhập một lần (SSO): Với token OAuth, bạn có thể đăng nhập vào nhiều dịch vụ hoặc ứng dụng chỉ bằng một lần đăng nhập, giúp cuộc sống dễ dàng và an toàn hơn.

*   Phân quyền xuyên hệ thống: Token OAuth cho phép bạn chia sẻ quyền xác thực hoặc quyền truy cập của mình trên nhiều hệ thống khác nhau, để bạn không phải đăng nhập riêng ở từng nơi.

*   Truy cập hồ sơ người dùng: Các ứng dụng có token OAuth có thể truy cập một số phần trong hồ sơ người dùng mà bạn cho phép, nhưng chúng sẽ không thấy được mọi thứ.

Hãy nhớ rằng, OAuth 2.0 là tất cả về việc giữ an toàn cho bạn và dữ liệu của bạn, đồng thời mang lại trải nghiệm trực tuyến liền mạch và không phiền toái trên các ứng dụng và dịch vụ khác nhau.
