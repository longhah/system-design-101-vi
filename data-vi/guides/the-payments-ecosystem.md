---
title: 'Hệ sinh thái thanh toán'
description: 'Khám phá các bên tham gia và quy trình chính trong hệ sinh thái thanh toán.'
image: "https://assets.bytebytego.com/diagrams/0360-the-payments-ecosystem.png"
createdAt: "2024-03-09"
draft: false
categories:
  - payment-and-fintech
tags:
  - Fintech
  - Payments
---

Làm sao các startup fintech tìm được cơ hội mới giữa rất nhiều công ty thanh toán? PayPal, Stripe và Square thực sự làm gì?!

![The Payments Ecosystem](https://assets.bytebytego.com/diagrams/0360-the-payments-ecosystem.png)

## Bước 0-1

Chủ thẻ mở một tài khoản tại ngân hàng phát hành và nhận thẻ ghi nợ/tín dụng. Người bán đăng ký với ISO (Independent Sales Organization) hoặc MSP (Member Service Provider) cho việc bán hàng tại cửa hàng. ISO/MSP hợp tác với các payment processor để mở tài khoản merchant.

## Bước 2-5

Quy trình acquiring (thanh toán).

Payment gateway chấp nhận giao dịch mua và thu thập thông tin thanh toán. Sau đó thông tin được gửi đến payment processor, nơi dùng thông tin khách hàng để thu tiền. Acquiring processor gửi giao dịch đến card network. Nó cũng sở hữu và vận hành tài khoản của người bán trong quá trình settlement, việc này không diễn ra theo thời gian thực.

## Bước 6-8

Quy trình issuing (phát hành).

Issuing processor nói chuyện với card network thay mặt cho ngân hàng phát hành. Nó kiểm tra và vận hành tài khoản của khách hàng.

Tôi đã liệt kê một số công ty trong các mảng khác nhau trong sơ đồ. Hãy để ý rằng các công ty thanh toán thường bắt đầu từ một mảng, nhưng sau đó mở rộng sang nhiều mảng.
