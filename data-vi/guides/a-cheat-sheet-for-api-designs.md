---
title: 'Bảng tóm tắt thiết kế API'
description: 'Bảng tóm tắt tiện lợi để thiết kế API an toàn và hiệu quả.'
image: 'https://assets.bytebytego.com/diagrams/0137-cheat-sheet-for-api-design.png'
createdAt: '2024-02-14'
draft: false
categories:
  - api-web-development
tags:
  - API Design
  - Security
---

![](https://assets.bytebytego.com/diagrams/0137-cheat-sheet-for-api-design.png)

API phơi bày logic nghiệp vụ và dữ liệu cho các hệ thống bên ngoài, vì vậy việc thiết kế chúng an toàn và hiệu quả là rất quan trọng.

## Tạo API key

Thông thường ta tạo một app ID duy nhất cho mỗi client và tạo các cặp khoá công khai (access key) và khoá bí mật (secret key) khác nhau để đáp ứng các quyền khác nhau. Ví dụ, ta có thể tạo một cặp khoá cho quyền chỉ đọc và một cặp khác cho quyền đọc-ghi.

## Tạo chữ ký

Chữ ký được dùng để xác minh tính xác thực và toàn vẹn của các yêu cầu API. Chúng được tạo bằng khoá bí mật và thường gồm các bước sau:

*   Thu thập tham số
*   Tạo chuỗi cần ký
*   Băm chuỗi: Dùng hàm băm mật mã, như HMAC (Hash-based Message Authentication Code) kết hợp SHA-256, để băm chuỗi bằng khoá bí mật.
*   Gửi yêu cầu

Khi thiết kế API, việc quyết định những gì nên có trong tham số của HTTP request là rất quan trọng. Hãy đưa những thứ sau vào tham số yêu cầu:

*   Thông tin xác thực
*   Timestamp: Để ngăn tấn công phát lại (replay attack).
*   Dữ liệu riêng của yêu cầu: Cần thiết để xử lý yêu cầu, như ID người dùng, chi tiết giao dịch hoặc truy vấn tìm kiếm.
*   Nonce: Chuỗi sinh ngẫu nhiên đưa vào mỗi yêu cầu để đảm bảo mỗi yêu cầu là duy nhất và ngăn tấn công phát lại.

## Hướng dẫn bảo mật

Để bảo vệ API trước các lỗ hổng và mối đe doạ phổ biến, hãy tuân theo các hướng dẫn bảo mật này.
