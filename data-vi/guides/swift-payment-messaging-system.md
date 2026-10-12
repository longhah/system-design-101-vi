---
title: 'Hệ thống nhắn tin thanh toán SWIFT'
description: 'Khám phá hệ thống SWIFT và vai trò của nó trong thanh toán xuyên biên giới an toàn.'
image: "https://assets.bytebytego.com/diagrams/0348-swift-payment-messaging-system.png"
createdAt: "2024-02-28"
draft: false
categories:
  - payment-and-fintech
tags:
  - "Payments"
  - "Finance"
---

![](https://assets.bytebytego.com/diagrams/0348-swift-payment-messaging-system.png)

Có thể bạn đã nghe về SWIFT. SWIFT là gì? Nó đóng vai trò gì trong thanh toán xuyên biên giới? Bạn có thể tìm thấy câu trả lời cho những câu hỏi này trong bài viết này.

Society for Worldwide Interbank Financial Telecommunication (SWIFT) là **hệ thống nhắn tin** an toàn chính kết nối các ngân hàng trên thế giới.

Hệ thống đặt tại Bỉ này do các ngân hàng thành viên vận hành và xử lý hàng triệu thông điệp thanh toán mỗi ngày. Sơ đồ trên minh hoạ cách các thông điệp thanh toán được truyền từ Bank A (ở New York) đến Bank B (ở London).

## Luồng thông điệp SWIFT

Bước 1: Bank A gửi một thông điệp chứa chi tiết chuyển tiền đến Regional Processor A ở New York. Đích đến là Bank B.

Bước 2: Regional processor kiểm tra định dạng và gửi đến Slice Processor A. Regional Processor chịu trách nhiệm kiểm tra thông điệp đầu vào và xếp hàng thông điệp đầu ra. Slice Processor chịu trách nhiệm lưu và định tuyến thông điệp một cách an toàn.

Bước 3: Slice Processor A lưu thông điệp.

Bước 4: Slice Processor A thông báo cho Regional Processor A rằng thông điệp đã được lưu.

Bước 5: Regional Processor A gửi ACK/NAK cho Bank A. ACK nghĩa là thông điệp sẽ được gửi đến Bank B. NAK nghĩa là thông điệp sẽ KHÔNG được gửi đến Bank B.

Bước 6: Slice Processor A gửi thông điệp đến Regional Processor B ở London.

Bước 7: Regional Processor B lưu thông điệp tạm thời.

Bước 8: Regional Processor B gán một ID duy nhất MON (Message Output Number) cho thông điệp và gửi đến Slice Processor B.

Bước 9: Slice Processor B kiểm tra MON.

Bước 10: Slice Processor B cho phép Regional Processor B gửi thông điệp đến Bank B.

Bước 11: Regional Processor B gửi thông điệp đến Bank B.

Bước 12: Bank B nhận thông điệp và lưu lại.

Bước 13: Bank B gửi UAK/UNK cho Regional Processor B. UAK (user positive acknowledgment) nghĩa là Bank B đã nhận thông điệp không có lỗi; UNK (user negative acknowledgment) nghĩa là Bank B gặp lỗi checksum.

Bước 14: Regional Processor B tạo một báo cáo dựa trên phản hồi của Bank B và gửi đến Slice Processor B.

Bước 15: Slice Processor B lưu báo cáo.

Bước 16 - 17: Slice Processor B gửi một bản sao báo cáo đến Slice Processor A. Slice Processor A lưu báo cáo.
