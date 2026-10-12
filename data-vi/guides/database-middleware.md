---
title: 'Database Middleware'
description: 'Khám phá database middleware để định tuyến trong suốt và đơn giản hoá code.'
image: "https://assets.bytebytego.com/diagrams/0276-middleware-png.png"
createdAt: "2024-02-25"
draft: false
categories:
  - software-architecture
tags:
  - Database Routing
  - Proxy
---

![](https://assets.bytebytego.com/diagrams/0276-middleware-png.png)

Có hai cách phổ biến để triển khai mẫu read replica:

1. Nhúng logic định tuyến vào code ứng dụng (đã giải thích ở bài trước).
2. Dùng database middleware.

Ở đây ta tập trung vào cách 2. Middleware cung cấp định tuyến trong suốt giữa ứng dụng và máy chủ cơ sở dữ liệu. Ta có thể tuỳ biến logic định tuyến dựa trên các quy tắc phức tạp như người dùng, schema, câu lệnh, v.v.

Sơ đồ trên minh hoạ cách thiết lập:

1.  Khi Alice đặt đơn trên Amazon, yêu cầu được gửi tới Order Service.
2.  Order Service không tương tác trực tiếp với cơ sở dữ liệu. Thay vào đó, nó gửi truy vấn cơ sở dữ liệu tới database middleware.
3.  Database middleware định tuyến các thao tác ghi tới cơ sở dữ liệu chính. Dữ liệu được sao chép sang hai replica.
4.  Alice xem chi tiết đơn hàng (đọc). Yêu cầu được gửi qua middleware.
5.  Alice xem lịch sử đơn hàng gần đây (đọc). Yêu cầu được gửi qua middleware.

Database middleware đóng vai trò proxy giữa ứng dụng và cơ sở dữ liệu. Nó dùng giao thức mạng MySQL chuẩn để giao tiếp.

## Ưu điểm

*   Code ứng dụng đơn giản hơn. Ứng dụng không cần biết topology cơ sở dữ liệu và không cần quản lý truy cập cơ sở dữ liệu trực tiếp.
*   Tương thích tốt hơn. Middleware dùng giao thức mạng MySQL. Bất kỳ client tương thích MySQL nào cũng dễ dàng kết nối với middleware. Điều này giúp di chuyển cơ sở dữ liệu dễ hơn.

## Nhược điểm

*   Hệ thống phức tạp hơn. Database middleware là một hệ thống phức tạp. Vì mọi truy vấn cơ sở dữ liệu đều đi qua middleware, thường cần thiết lập tính sẵn sàng cao để tránh điểm lỗi duy nhất.
*   Thêm tầng middleware nghĩa là thêm độ trễ mạng. Vì vậy tầng này cần hiệu năng xuất sắc.
