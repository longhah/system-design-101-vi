---
title: 'Hệ thống thanh toán'
description: 'Khám phá kiến trúc và luồng của một hệ thống thanh toán điển hình.'
image: "https://assets.bytebytego.com/diagrams/0299-payment-system.jpeg"
createdAt: "2024-03-07"
draft: false
categories:
  - payment-and-fintech
  - how-it-works
tags:
  - "Payment Processing"
  - "System Design"
---

![](https://assets.bytebytego.com/diagrams/0299-payment-system.jpeg)

Đây là cách dòng tiền di chuyển khi bạn nhấn nút Buy trên Amazon hoặc bất kỳ trang thương mại điện tử yêu thích nào của bạn.

## Luồng thanh toán

*   Khi người dùng nhấn nút "Buy", một payment event được tạo ra và gửi đến payment service.

*   Payment service lưu payment event vào database.

*   Đôi khi một payment event có thể chứa nhiều payment order. Ví dụ, bạn có thể chọn sản phẩm từ nhiều người bán trong một lần thanh toán. Payment service sẽ gọi payment executor cho mỗi payment order.

*   Payment executor lưu payment order vào database.

*   Payment executor gọi một PSP bên ngoài để hoàn tất thanh toán bằng thẻ tín dụng.

*   Sau khi payment executor thực thi thanh toán thành công, payment service sẽ cập nhật wallet để ghi lại số tiền mà người bán tương ứng có được.

*   Wallet server lưu thông tin số dư đã cập nhật vào database.

*   Sau khi wallet service cập nhật thành công thông tin số dư của người bán, payment service sẽ gọi ledger để cập nhật.

*   Ledger service ghi thêm thông tin ledger mới vào database.

*   Mỗi đêm, PSP hoặc ngân hàng gửi file settlement cho khách hàng của họ. File settlement chứa số dư của tài khoản ngân hàng, cùng với tất cả các giao dịch đã diễn ra trên tài khoản đó trong ngày.
