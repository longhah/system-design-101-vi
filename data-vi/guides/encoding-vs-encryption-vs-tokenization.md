---
title: 'Encoding, Encryption và Tokenization'
description: 'Hiểu encoding, encryption và tokenization trong xử lý dữ liệu.'
image: "https://assets.bytebytego.com/diagrams/0033-encoding-vs-encryption-vs-tokenization.png"
createdAt: "2024-02-11"
draft: false
categories:
  - security
tags:
  - "Data Security"
  - "Data Handling"
---

![](https://assets.bytebytego.com/diagrams/0033-encoding-vs-encryption-vs-tokenization.png)

Encoding (mã hoá định dạng), encryption (mã hoá bảo mật) và tokenization (token hoá) là ba quá trình khác nhau xử lý dữ liệu theo cách khác nhau cho các mục đích khác nhau, gồm truyền dữ liệu, bảo mật và tuân thủ.

Trong thiết kế hệ thống, ta cần chọn đúng cách xử lý thông tin nhạy cảm.

## Encoding

Encoding chuyển dữ liệu sang định dạng khác bằng một lược đồ có thể dễ dàng đảo ngược. Ví dụ là mã hoá Base64, mã hoá dữ liệu nhị phân thành ký tự ASCII, giúp truyền dữ liệu dễ hơn qua các môi trường được thiết kế cho dữ liệu văn bản.

Encoding không nhằm bảo mật dữ liệu. Dữ liệu đã mã hoá có thể dễ dàng giải mã bằng cùng lược đồ mà không cần khoá.

## Encryption

Encryption dùng các thuật toán phức tạp với khoá để biến đổi dữ liệu. Encryption có thể đối xứng (dùng cùng khoá để mã hoá và giải mã) hoặc bất đối xứng (dùng public key để mã hoá và private key để giải mã).

Encryption được thiết kế để bảo vệ tính bảo mật của dữ liệu bằng cách biến dữ liệu đọc được (plaintext) thành định dạng không đọc được (ciphertext) bằng thuật toán và khoá bí mật. Chỉ người có khoá đúng mới giải mã và truy cập được dữ liệu gốc.

## Tokenization

Tokenization là quá trình thay dữ liệu nhạy cảm bằng các chỗ giữ chỗ không nhạy cảm gọi là token. Ánh xạ giữa dữ liệu gốc và token được lưu an toàn trong token vault. Các token này có thể dùng trong nhiều hệ thống và quy trình mà không lộ dữ liệu gốc, giảm rủi ro rò rỉ dữ liệu.

Tokenization thường dùng để bảo vệ thông tin thẻ tín dụng, số định danh cá nhân và dữ liệu nhạy cảm khác. Tokenization rất an toàn vì token không chứa bất kỳ phần nào của dữ liệu gốc nên không thể dịch ngược để lộ dữ liệu gốc. Nó đặc biệt hữu ích để tuân thủ các quy định như PCI DSS.
