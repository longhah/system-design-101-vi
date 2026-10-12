---
title: 'gRPC hoạt động thế nào?'
description: 'Tìm hiểu cách gRPC hoạt động, luồng dữ liệu và lợi ích về hiệu năng.'
image: 'https://assets.bytebytego.com/diagrams/0210-grpc.png'
createdAt: '2024-01-28'
draft: false
categories:
  - api-web-development
tags:
  - gRPC
  - RPC
---

![](https://assets.bytebytego.com/diagrams/0210-grpc.png)

RPC (Remote Procedure Call) được gọi là **"remote"** vì nó cho phép các dịch vụ từ xa giao tiếp khi chúng được triển khai trên các server khác nhau trong kiến trúc microservice. Dưới góc nhìn người dùng, nó hoạt động như một lời gọi hàm cục bộ.

Sơ đồ trên minh hoạ luồng dữ liệu tổng thể của **gRPC.**

*   Bước 1: Một lời gọi REST được thực hiện từ client. Phần body của request thường ở định dạng JSON.

*   Bước 2 - 4: Order service (gRPC client) nhận lời gọi REST, biến đổi nó và thực hiện lời gọi RPC đến payment service. gRPC mã hoá **client stub** thành định dạng nhị phân rồi gửi đến tầng transport cấp thấp.

*   Bước 5: gRPC gửi các packet qua mạng bằng HTTP2. Nhờ mã hoá nhị phân và tối ưu mạng, gRPC được cho là nhanh hơn JSON 5 lần.

*   Bước 6 - 8: Payment service (gRPC server) nhận packet từ mạng, giải mã và gọi ứng dụng server.

*   Bước 9 - 11: Kết quả được trả về từ ứng dụng server, được mã hoá và gửi đến tầng transport.

*   Bước 12 - 14: Order service nhận packet, giải mã và gửi kết quả đến ứng dụng client.
