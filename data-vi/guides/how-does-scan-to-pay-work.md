---
title: 'Quét mã để thanh toán hoạt động thế nào'
description: 'Khám phá cơ chế đằng sau hệ thống quét mã thanh toán và ví điện tử.'
image: "https://assets.bytebytego.com/diagrams/0323-scan-to-pay.png"
createdAt: "2024-03-05"
draft: false
categories:
  - payment-and-fintech
tags:
  - "Payment Systems"
  - "QR Codes"
---

![](https://assets.bytebytego.com/diagrams/0323-scan-to-pay.png)

Làm sao bạn thanh toán từ ví điện tử như Paypal, Paytm hay Venmo bằng cách quét mã QR?

Để hiểu quá trình này, ta cần chia quá trình "quét mã để thanh toán" thành hai quá trình con:

1. Merchant sinh mã QR và hiển thị lên màn hình
2. Consumer quét mã QR và thanh toán

Sau đây là các bước sinh mã QR:

1. Khi bạn muốn thanh toán cho món hàng, thu ngân cộng tất cả hàng hoá và tính tổng số tiền phải trả, ví dụ $123.45. Quầy thanh toán có order ID là SN129803. Thu ngân bấm nút "checkout".
2. Máy tính của thu ngân gửi order ID và số tiền đến PSP.
3. PSP lưu thông tin này vào database và sinh một URL mã QR.
4. Dịch vụ Payment Gateway của PSP đọc URL mã QR.
5. Payment gateway trả URL mã QR về máy tính của merchant.
6. Máy tính của merchant gửi URL (hoặc hình ảnh) mã QR đến quầy thanh toán.
7. Quầy thanh toán hiển thị mã QR.

7 bước này hoàn tất trong chưa đầy một giây. Giờ đến lượt consumer thanh toán từ ví điện tử bằng cách quét mã QR:

1. Consumer mở ứng dụng ví điện tử để quét mã QR.
2. Sau khi xác nhận số tiền đúng, client bấm nút "pay".
3. Ứng dụng ví điện tử thông báo cho PSP rằng consumer đã thanh toán cho mã QR đã cho.
4. Payment gateway của PSP đánh dấu mã QR này là đã thanh toán và trả thông báo thành công về ứng dụng ví điện tử của consumer.
5. Payment gateway của PSP thông báo cho merchant rằng consumer đã thanh toán cho mã QR đã cho.
