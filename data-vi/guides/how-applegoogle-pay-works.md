---
title: 'Apple Pay và Google Pay hoạt động thế nào?'
description: 'Khám phá cơ chế của Apple Pay và Google Pay trong giao dịch an toàn.'
image: "https://assets.bytebytego.com/diagrams/0002-apple-pay.jpg"
createdAt: "2024-03-12"
draft: false
categories:
  - payment-and-fintech
tags:
  - "Payment Systems"
  - "Mobile Payments"
---

![](https://assets.bytebytego.com/diagrams/0002-apple-pay.jpg)

Sơ đồ trên cho thấy sự khác biệt. Cả hai cách đều rất an toàn nhưng cách triển khai khác nhau. Để hiểu sự khác biệt, ta chia quy trình thành hai luồng.

## Luồng đăng ký thẻ tín dụng

## Luồng thanh toán cơ bản

1.  Luồng đăng ký được biểu diễn bởi các bước 1~3 ở cả hai trường hợp. Điểm khác biệt:

*   **Apple Pay:** Apple không lưu bất kỳ thông tin thẻ nào. Nó chuyển thông tin thẻ cho ngân hàng. Ngân hàng trả về một token gọi là DAN (device account number) cho iPhone. iPhone sau đó lưu DAN vào một chip phần cứng đặc biệt.

*   **Google Pay:** Khi bạn đăng ký thẻ tín dụng với Google Pay, thông tin thẻ được lưu trên máy chủ Google. Google trả về một payment token cho điện thoại.

2.  Khi bạn nhấn nút "Pay" trên điện thoại, luồng thanh toán cơ bản bắt đầu. Điểm khác biệt:

*   **Apple Pay:** Với iPhone, máy chủ thương mại điện tử chuyển DAN cho ngân hàng.

*   **Google Pay:** Với Google Pay, máy chủ thương mại điện tử chuyển payment token cho máy chủ Google. Máy chủ Google tra cứu thông tin thẻ tín dụng và chuyển cho ngân hàng.

Trong sơ đồ, mũi tên đỏ nghĩa là thông tin thẻ tín dụng có mặt trên mạng công cộng, dù đã được mã hoá.

Tài liệu tham khảo:

[1] [Apple Pay security and privacy overview](https://support.apple.com/en-us/101554)

[2] [Google Pay for Payments](https://developers.google.com/pay/api/android/overview)

[3] [Apple Pay vs. Google Pay: How They Work](https://www.investopedia.com/articles/personal-finance/010215/apple-pay-vs-google-wallet-how-they-work.asp)
