---
title: 'Hệ thống Cache có thể sai ở đâu?'
description: 'Khám phá các cạm bẫy phổ biến của cache và chiến lược giảm thiểu hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0038-how-caches-can-go-wrong.png"
createdAt: "2024-03-01"
draft: false
categories:
  - caching-performance
tags:
  - Caching
  - Performance
---

![](https://assets.bytebytego.com/diagrams/0038-how-caches-can-go-wrong.png)

Sơ đồ trên cho thấy 4 trường hợp điển hình khi cache có thể gặp sự cố và cách giải quyết.

## 1. Vấn đề Thundering Herd

Xảy ra khi một lượng lớn key trong cache hết hạn cùng lúc. Khi đó các yêu cầu truy vấn đánh thẳng vào cơ sở dữ liệu, gây quá tải cho cơ sở dữ liệu.

Có hai cách giảm thiểu: một là tránh đặt cùng thời gian hết hạn cho các key, thêm một số ngẫu nhiên vào cấu hình; hai là chỉ cho phép dữ liệu nghiệp vụ cốt lõi truy cập cơ sở dữ liệu và chặn dữ liệu không cốt lõi cho đến khi cache hoạt động trở lại.

## 2. Cache Penetration

Xảy ra khi key không tồn tại trong cả cache lẫn cơ sở dữ liệu. Ứng dụng không thể lấy dữ liệu liên quan từ cơ sở dữ liệu để cập nhật cache. Vấn đề này tạo áp lực lớn lên cả cache và cơ sở dữ liệu.

Để giải quyết, có hai gợi ý.
*   Cache giá trị null cho các key không tồn tại, tránh đánh vào cơ sở dữ liệu.
*   Dùng bloom filter để kiểm tra key có tồn tại trước, và nếu key không tồn tại, ta có thể tránh truy cập cơ sở dữ liệu.

## 3. Cache Breakdown

Tương tự vấn đề thundering herd. Xảy ra khi một hot key hết hạn. Một lượng lớn yêu cầu đánh vào cơ sở dữ liệu.

Vì các hot key chiếm 80% truy vấn, ta không đặt thời gian hết hạn cho chúng.

## 4. Cache Crash

Xảy ra khi cache ngừng hoạt động và mọi yêu cầu đều đi vào cơ sở dữ liệu.

Có hai cách giải quyết.
*   Thiết lập circuit breaker, và khi cache ngừng hoạt động, các dịch vụ ứng dụng không thể truy cập cache hay cơ sở dữ liệu.
*   Thiết lập cluster cho cache để cải thiện tính sẵn sàng của cache.
