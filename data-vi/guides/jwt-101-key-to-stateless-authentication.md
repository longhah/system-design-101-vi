---
title: 'JWT 101: Chìa khóa cho xác thực phi trạng thái'
description: 'Tìm hiểu về JSON Web Token (JWT) cho xác thực phi trạng thái an toàn.'
image: "https://assets.bytebytego.com/diagrams/0244-jwt-101-key-to-stateless-authentication.png"
createdAt: "2024-03-01"
draft: false
categories:
  - security
tags:
  - "authentication"
  - "jwt"
---

![](https://assets.bytebytego.com/diagrams/0244-jwt-101-key-to-stateless-authentication.png)

JWT hay JSON Web Token là một tiêu chuẩn mở để truyền thông tin một cách an toàn giữa hai bên. Chúng được dùng rộng rãi cho xác thực (authentication) và phân quyền (authorization).

Một JWT gồm ba thành phần chính:

1. Header

Mỗi JWT đều mang một header chỉ định thuật toán dùng để ký JWT. Header được viết dưới định dạng JSON.

2. Payload

Payload bao gồm các claim và dữ liệu người dùng. Có nhiều loại claim khác nhau như claim đã đăng ký (registered), claim công khai (public) và claim riêng tư (private).

3. Signature

Signature là thứ khiến JWT trở nên an toàn. Nó được tạo ra bằng cách lấy header đã mã hóa, payload đã mã hóa, khóa bí mật và thuật toán rồi ký.

JWT có thể được ký theo hai cách khác nhau:

*   **Ký đối xứng (Symmetric Signatures)**

    Cách này dùng một khóa bí mật duy nhất cho cả việc ký token lẫn xác minh token. Khóa này phải được chia sẻ giữa server ký JWT và hệ thống xác minh nó.

*   **Ký bất đối xứng (Asymmetric Signatures)**

    Trong trường hợp này, một private key được dùng để ký token, và một public key để xác minh. Private key được giữ an toàn trên server, còn public key có thể được phân phối cho bất kỳ ai cần xác minh token.
