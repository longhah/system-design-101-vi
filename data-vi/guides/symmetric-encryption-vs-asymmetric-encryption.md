---
title: 'Mã hoá đối xứng vs mã hoá bất đối xứng'
description: 'Khám phá mã hoá đối xứng và bất đối xứng: phương pháp, bảo mật và use case.'
image: "https://assets.bytebytego.com/diagrams/0349-symmetric-encryption-vs-asymmetric-encryption.png"
createdAt: "2024-02-27"
draft: false
categories:
  - security
tags:
  - "Encryption"
  - "Cryptography"
---

![](https://assets.bytebytego.com/diagrams/0349-symmetric-encryption-vs-asymmetric-encryption.png)

Mã hoá đối xứng và mã hoá bất đối xứng là hai loại kỹ thuật mật mã dùng để bảo vệ dữ liệu và truyền thông, nhưng chúng khác nhau ở phương pháp mã hoá và giải mã.

*   Trong mã hoá đối xứng, một khoá duy nhất được dùng cho cả mã hoá và giải mã dữ liệu. Nó nhanh hơn và có thể áp dụng cho việc mã hoá/giải mã dữ liệu khối lượng lớn. Ví dụ, chúng ta có thể dùng nó để mã hoá khối lượng lớn dữ liệu PII (Personally Identifiable Information). Nó đặt ra thách thức trong quản lý khoá vì bên gửi và bên nhận dùng chung một khoá.

*   Mã hoá bất đối xứng dùng một cặp khoá: public key và private key. Public key được phân phối tự do và dùng để mã hoá dữ liệu, trong khi private key được giữ bí mật và dùng để giải mã dữ liệu. Nó bảo mật hơn mã hoá đối xứng vì private key không bao giờ được chia sẻ. Tuy nhiên, mã hoá bất đối xứng chậm hơn do sự phức tạp của việc tạo khoá và tính toán. Ví dụ, HTTPS dùng mã hoá bất đối xứng để trao đổi session key trong TLS handshake, sau đó HTTPS dùng mã hoá đối xứng cho các giao tiếp tiếp theo.
