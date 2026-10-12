---
title: 'Cách triển khai mẫu read replica'
description: 'Tìm hiểu cách triển khai mẫu read replica bằng middleware cơ sở dữ liệu.'
image: "https://assets.bytebytego.com/diagrams/0162-database-middleware.png"
createdAt: "2024-03-03"
draft: false
categories:
  - database-and-storage
tags:
  - Database
  - Read Replicas
---

![](https://assets.bytebytego.com/diagrams/0162-database-middleware.png)

Có hai cách phổ biến để triển khai mẫu read replica:

*   Nhúng logic định tuyến vào mã ứng dụng (đã giải thích trong bài trước).
*   Dùng middleware cơ sở dữ liệu.

Ở đây chúng ta tập trung vào cách thứ hai. Middleware cung cấp khả năng định tuyến minh bạch giữa ứng dụng và các server cơ sở dữ liệu. Ta có thể tùy chỉnh logic định tuyến dựa trên những quy tắc phức tạp như người dùng, schema, câu lệnh, v.v.

Sơ đồ trên minh họa cách thiết lập:

1.  Khi Alice đặt hàng trên Amazon, request được gửi tới Order Service.
2.  Order Service không tương tác trực tiếp với cơ sở dữ liệu. Thay vào đó, nó gửi các truy vấn cơ sở dữ liệu tới middleware cơ sở dữ liệu.
3.  Middleware định tuyến các thao tác ghi tới cơ sở dữ liệu primary. Dữ liệu được sao chép tới hai replica.
4.  Alice xem chi tiết đơn hàng (thao tác đọc). Request được gửi qua middleware.
5.  Alice xem lịch sử đơn hàng gần đây (thao tác đọc). Request được gửi qua middleware.

Middleware cơ sở dữ liệu đóng vai trò proxy giữa ứng dụng và các cơ sở dữ liệu. Nó dùng giao thức mạng MySQL tiêu chuẩn để giao tiếp.

## Ưu điểm

*   Mã ứng dụng đơn giản hơn. Ứng dụng không cần biết về cấu trúc cơ sở dữ liệu cũng như không phải tự quản lý việc truy cập cơ sở dữ liệu.

*   Tương thích tốt hơn. Middleware dùng giao thức mạng MySQL. Bất kỳ client tương thích MySQL nào cũng có thể kết nối tới middleware một cách dễ dàng. Điều này giúp việc di trú cơ sở dữ liệu trở nên dễ hơn.

## Nhược điểm

*   Hệ thống phức tạp hơn. Middleware cơ sở dữ liệu là một hệ thống phức tạp. Vì mọi truy vấn cơ sở dữ liệu đều đi qua middleware, nó thường cần được thiết lập với tính sẵn sàng cao để tránh điểm lỗi đơn (single point of failure).

*   Thêm một lớp middleware nghĩa là thêm độ trễ mạng. Vì vậy lớp này đòi hỏi hiệu năng rất tốt.
