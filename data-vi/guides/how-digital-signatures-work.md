---
title: 'Chữ ký số hoạt động thế nào'
description: 'Tìm hiểu cách chữ ký số hoạt động để bảo mật tài liệu điện tử.'
image: "https://assets.bytebytego.com/diagrams/0219-how-digital-signatures-work.png"
createdAt: "2024-02-24"
draft: false
categories:
  - security
tags:
  - Cryptography
  - Security
---

![](https://assets.bytebytego.com/diagrams/0219-how-digital-signatures-work.png)

Chữ ký số là một loại chữ ký điện tử đặc biệt để ký và bảo mật các tài liệu truyền điện tử.

Chữ ký số giống chữ ký tay vì chúng là duy nhất với mỗi người. Chúng xác định danh tính người ký.

Dưới đây là ví dụ về quy trình hoạt động của chữ ký số với Alice là người gửi và John là người nhận:

1. Alice tạo một cặp khoá mật mã gồm private key và public key tương ứng. Private key được giữ bí mật và chỉ người ký biết, còn public key có thể chia sẻ công khai.

2. Người ký (Alice) dùng hàm băm để tạo từ tài liệu một chuỗi số và chữ có độ dài cố định duy nhất, gọi là hash. Giá trị hash này đại diện cho nội dung tài liệu.

3. Alice dùng private key của mình để mã hoá giá trị hash của thông điệp. Giá trị hash này được gọi là chữ ký số.

4. Chữ ký số được đính kèm vào tài liệu gốc, tạo thành tài liệu đã ký số. Nó được truyền qua mạng đến người nhận.

5. Người nhận (John) trích xuất cả chữ ký số và giá trị hash gốc từ tài liệu.

6. Người nhận dùng public key của Alice để giải mã chữ ký số. Điều này cho ra giá trị hash ban đầu đã được mã hoá bằng private key.

7. Người nhận tính giá trị hash mới cho thông điệp nhận được bằng cùng thuật toán băm như người ký. Sau đó so sánh hash tính lại này với giá trị hash đã giải mã từ chữ ký số.

8. Nếu hai giá trị hash bằng nhau, chữ ký số hợp lệ, và có thể xác định tài liệu không bị giả mạo hay thay đổi.
