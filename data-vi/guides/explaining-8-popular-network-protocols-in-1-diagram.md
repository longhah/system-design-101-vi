---
title: 'Giải thích 8 giao thức mạng phổ biến trong 1 sơ đồ'
description: 'Hướng dẫn trực quan để hiểu 8 giao thức mạng thông dụng.'
image: "https://assets.bytebytego.com/diagrams/0292-explaining-8-popular-network-protocols-in-1-diagram.png"
createdAt: "2024-03-15"
draft: false
categories:
  - computer-fundamentals
tags:
  - "Networking"
  - "Protocols"
---

Giao thức mạng là các phương pháp chuẩn để truyền dữ liệu giữa hai máy tính trong mạng.

![](https://assets.bytebytego.com/diagrams/0292-explaining-8-popular-network-protocols-in-1-diagram.png)

## 1. HTTP (HyperText Transfer Protocol)

HTTP là giao thức để lấy tài nguyên như tài liệu HTML. Nó là nền tảng của mọi trao đổi dữ liệu trên Web và là giao thức client-server.

## 2. HTTP/3

HTTP/3 là bản sửa đổi lớn tiếp theo của HTTP. Nó chạy trên QUIC, một giao thức tầng giao vận mới được thiết kế cho internet di động. Nó dựa vào UDP thay vì TCP, giúp trang web phản hồi nhanh hơn. Các ứng dụng VR cần nhiều băng thông hơn để render chi tiết phức tạp của cảnh ảo và nhiều khả năng sẽ hưởng lợi từ việc chuyển sang HTTP/3 chạy trên QUIC.

## 3. HTTPS (HyperText Transfer Protocol Secure)

HTTPS mở rộng HTTP và dùng mã hoá để giao tiếp an toàn.

## 4. WebSocket

WebSocket là giao thức cung cấp giao tiếp song công hoàn toàn (full-duplex) qua TCP. Client thiết lập WebSocket để nhận cập nhật thời gian thực từ các dịch vụ back-end. Không như REST luôn "kéo" (pull) dữ liệu, WebSocket cho phép dữ liệu được "đẩy" (push). Các ứng dụng như game trực tuyến, giao dịch chứng khoán và nhắn tin tận dụng WebSocket để giao tiếp thời gian thực.

## 5. TCP (Transmission Control Protocol)

TCP được thiết kế để gửi gói tin qua internet và đảm bảo dữ liệu, tin nhắn được chuyển thành công qua mạng. Nhiều giao thức tầng ứng dụng được xây dựng trên TCP.

## 6. UDP (User Datagram Protocol)

UDP gửi gói tin trực tiếp đến máy tính đích mà không cần thiết lập kết nối trước. UDP thường được dùng trong các giao tiếp nhạy cảm về thời gian, nơi thỉnh thoảng rớt gói còn tốt hơn là chờ. Lưu lượng thoại và video thường được gửi bằng giao thức này.

## 7. SMTP (Simple Mail Transfer Protocol)

SMTP là giao thức chuẩn để chuyển thư điện tử từ người dùng này sang người dùng khác.

## 8. FTP (File Transfer Protocol)

FTP được dùng để truyền tệp máy tính giữa client và server. Nó có các kết nối riêng cho kênh điều khiển và kênh dữ liệu.
