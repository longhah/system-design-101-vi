---
title: 'Discord lưu trữ hàng nghìn tỷ tin nhắn như thế nào'
description: 'Tìm hiểu cách Discord phát triển hệ thống lưu trữ tin nhắn để xử lý hàng nghìn tỷ tin nhắn.'
image: 'https://assets.bytebytego.com/diagrams/0174-discord-store-messages.png'
createdAt: '2024-03-12'
draft: false
categories:
  - real-world-case-studies
tags:
  - Databases
  - Architecture
---

![](https://assets.bytebytego.com/diagrams/0174-discord-store-messages.png)

Sơ đồ trên cho thấy quá trình tiến hoá lưu trữ tin nhắn tại Discord:

MongoDB ➡️ Cassandra ➡️ ScyllaDB

Năm 2015, phiên bản đầu tiên của Discord được xây dựng trên một MongoDB replica duy nhất. Khoảng tháng 11/2015, MongoDB lưu 100 triệu tin nhắn và RAM không thể chứa nổi dữ liệu và index nữa. Độ trễ trở nên không thể đoán trước. Lưu trữ tin nhắn cần chuyển sang cơ sở dữ liệu khác. Cassandra được chọn.

Năm 2017, Discord có 12 node Cassandra và lưu hàng tỷ tin nhắn.

Đầu năm 2022, có 177 node với hàng nghìn tỷ tin nhắn. Đến lúc này, độ trễ không thể đoán trước và các thao tác bảo trì trở nên quá tốn kém để chạy.

Có nhiều nguyên nhân gây ra vấn đề:

*   Cassandra dùng LSM tree làm cấu trúc dữ liệu nội bộ. Việc đọc tốn kém hơn ghi. Có thể có nhiều lượt đọc đồng thời trên một server với hàng trăm người dùng, gây ra hotspot.
*   Bảo trì cluster, như nén SSTable, ảnh hưởng hiệu năng.
*   Garbage collection pause gây ra các đột biến độ trễ đáng kể

ScyllaDB là cơ sở dữ liệu tương thích Cassandra viết bằng C++. Discord thiết kế lại kiến trúc với một API nguyên khối, một data service viết bằng Rust và lưu trữ dựa trên ScyllaDB.

Độ trễ đọc p99 trên ScyllaDB là 15ms so với 40-125ms trên Cassandra. Độ trễ ghi p99 là 5ms so với 5-70ms trên Cassandra.
