---
title: 'Top 5 cách phổ biến để cải thiện hiệu năng API'
description: 'Khám phá 5 cách phổ biến để tăng hiệu năng API của bạn một cách hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0001-how-to-improve-api-performance.png"
createdAt: "2024-03-14"
draft: false
categories:
  - caching-performance
tags:
  - api performance
  - optimization
---

![](https://assets.bytebytego.com/diagrams/0001-how-to-improve-api-performance.png)

## 1. Phân trang kết quả:

Phương pháp này dùng để tối ưu các tập kết quả lớn bằng cách stream chúng về client, tăng khả năng phản hồi của service và trải nghiệm người dùng.

## 2. Ghi log bất đồng bộ:

Cách này gửi log vào một buffer không khoá và trả về ngay, thay vì phải xử lý ổ đĩa ở mọi lời gọi. Log được flush xuống ổ đĩa định kỳ, giảm đáng kể chi phí I/O.

## 3. Caching dữ liệu:

Dữ liệu được truy cập thường xuyên có thể được lưu trong cache để tăng tốc truy xuất. Client kiểm tra cache trước khi truy vấn database, với các giải pháp lưu trữ như Redis cho truy cập nhanh hơn nhờ lưu trong bộ nhớ.

## 4. Nén payload:

Để giảm thời gian truyền dữ liệu, request và response có thể được nén (ví dụ dùng gzip), khiến quá trình upload và download nhanh hơn.

## 5. Connection Pooling:

Kỹ thuật này dùng một pool các kết nối đang mở để quản lý tương tác với database, qua đó giảm chi phí mở và đóng kết nối mỗi khi cần nạp dữ liệu. Pool quản lý vòng đời của các kết nối để sử dụng tài nguyên hiệu quả.
