---
title: 'Làm sao tránh thanh toán trùng'
description: 'Tìm hiểu cách ngăn thanh toán trùng trong hệ thống thanh toán của bạn.'
image: "https://assets.bytebytego.com/diagrams/0178-double-charge.jpg"
createdAt: "2024-03-11"
draft: false
categories:
  - payment-and-fintech
tags:
  - Payment Systems
  - Idempotency
---

![](https://assets.bytebytego.com/diagrams/0178-double-charge.jpg)

Một trong những vấn đề nghiêm trọng nhất mà hệ thống thanh toán có thể gặp là **thu tiền hai lần** của khách hàng. Khi thiết kế hệ thống thanh toán, điều quan trọng là đảm bảo hệ thống thực thi một lệnh thanh toán đúng một lần (exactly-once).

Thoạt nhìn, việc giao đúng một lần có vẻ rất khó giải quyết, nhưng nếu ta chia bài toán thành hai phần, nó dễ giải hơn nhiều. Về mặt toán học, một thao tác được thực thi đúng một lần nếu:

*   Nó được thực thi ít nhất một lần.
*   Đồng thời, nó được thực thi nhiều nhất một lần.

Giờ ta giải thích cách triển khai "ít nhất một lần" bằng retry và "nhiều nhất một lần" bằng kiểm tra idempotency.

## Retry

Đôi khi ta cần thử lại một giao dịch thanh toán do lỗi mạng hoặc timeout. Retry mang lại đảm bảo ít nhất một lần. Ví dụ, như trong Hình 10, client cố thực hiện thanh toán $10, nhưng thanh toán liên tục thất bại do kết nối mạng kém. Xét thấy điều kiện mạng có thể tốt hơn, client thử lại request và khoản thanh toán này cuối cùng thành công ở lần thử thứ tư.

## Idempotency

Từ góc nhìn API, idempotency nghĩa là client có thể thực hiện cùng một lời gọi lặp lại và tạo ra cùng kết quả.

Với giao tiếp giữa client (ứng dụng web và di động) và server, idempotency key thường là một giá trị duy nhất do client sinh ra và hết hạn sau một khoảng thời gian nhất định. UUID thường được dùng làm idempotency key và được nhiều công ty công nghệ như Stripe và PayPal khuyến nghị. Để thực hiện một request thanh toán idempotent, một idempotency key được thêm vào HTTP header: <idempotency-key: key\_value>.
