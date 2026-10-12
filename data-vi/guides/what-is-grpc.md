---
title: 'gRPC là gì?'
description: 'Tìm hiểu về gRPC, một framework RPC hiệu năng cao của Google.'
image: 'https://assets.bytebytego.com/diagrams/0054-what-is-grpc.png'
createdAt: '2024-03-08'
draft: false
categories:
  - api-web-development
tags:
  - gRPC
  - Microservices
---

![](https://assets.bytebytego.com/diagrams/0054-what-is-grpc.png)

gRPC là một framework RPC (Remote Procedure Call) mã nguồn mở, hiệu năng cao, do Google khởi phát. Nó dùng HTTP/2 để truyền tải, Protocol Buffers làm interface description language, và cung cấp các tính năng như xác thực, load balancing, v.v.

gRPC được thiết kế để đảm bảo giao tiếp hiệu quả và bền bỉ giữa các service trong kiến trúc microservices, khiến nó trở thành lựa chọn phổ biến để xây dựng hệ phân tán và API.

**Các tính năng chính của gRPC:**

*   **Protocol Buffers:** Mặc định gRPC dùng Protocol Buffers (tệp proto) làm interface definition language (IDL). Điều này khiến message của gRPC nhỏ và nhanh hơn so với JSON hay XML.
*   **Truyền tải trên nền HTTP/2:** gRPC dùng HTTP/2 để truyền tải, cho phép nhiều cải tiến so với HTTP/1.x.
*   **Hỗ trợ nhiều ngôn ngữ:** gRPC hỗ trợ rất nhiều ngôn ngữ lập trình.
*   **Streaming hai chiều:** gRPC hỗ trợ truyền request và response dạng streaming, cho phép phát triển những ứng dụng thời gian thực tinh vi với giao tiếp hai chiều như dịch vụ chat.
