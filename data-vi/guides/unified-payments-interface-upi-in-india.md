---
title: 'Unified Payments Interface (UPI)'
description: 'Khám phá kiến trúc và cách vận hành hệ thống thanh toán UPI của Ấn Độ.'
image: "https://assets.bytebytego.com/diagrams/0400-upi-2.png"
createdAt: "2024-03-04"
draft: false
categories:
  - payment-and-fintech
tags:
  - "Fintech"
  - "UPI"
---

![](https://assets.bytebytego.com/diagrams/0400-upi-2.png)

Unified Payments Interface (UPI) cho các giao dịch thời gian thực ở Ấn Độ là một case study hay cho các quốc gia khác trong lĩnh vực thanh toán.

## UPI là gì?

UPI là hệ thống thanh toán tức thời theo thời gian thực do National Payments Corporation of India phát triển.

Nó chiếm 60% giao dịch bán lẻ kỹ thuật số ở Ấn Độ hiện nay và vẫn đang tăng trưởng.

UPI = ngôn ngữ đánh dấu thanh toán + chuẩn cho thanh toán liên thông

Hãy cùng xem nó hoạt động thế nào.

## Đăng ký

*   Bob muốn mở tài khoản và cung cấp số điện thoại +91 12345678

*   Bob thực hiện xác minh điện thoại bằng OTP (One-Time Password)

*   Bob thiết lập VPA (Virtual Payment Address) bobaxis

*   Ứng dụng thanh toán của Bob tạo VPA với ngân hàng thanh toán (acquiring bank)

*   Ngân hàng thanh toán trả về VPA

*   Ứng dụng thanh toán trả VPA cho Bob

## Liên kết với tài khoản ngân hàng

*   Bob muốn liên kết tài khoản ngân hàng SBI của mình với VPA bob tại axis. Yêu cầu được chuyển tiếp đến NPCI (National Payments Corporation of India).

*   NPCI đóng vai trò switch giữa acquiring bank và issuing bank. Nó phân giải thông tin tài khoản từ VPA với các issuing bank khác nhau.

*   Bob xác thực bằng thông tin tài khoản và đặt PIN, dùng cho 2FA. Bước này đi xuyên suốt đến issuing bank.

## Thanh toán trực tiếp

1.  Alice nhập UPI ID của Bob là bob và số tiền 100 INR

2.  PhonePe xác minh và chuyển tiếp yêu cầu đến NPCI qua ngân hàng ICICI

3.  NPCI yêu cầu Axis Bank phân giải thông tin cho bob tại axis

4.  NPCI trích 100 INR từ tài khoản HDFC của Alice

5.  NPCI gửi chỉ thị đến ngân hàng SBI và cộng 100 INR vào tài khoản của Bob tại SBI.

6.  Khi thành công, NPCI thông báo cho các ứng dụng thanh toán qua acquiring bank.
