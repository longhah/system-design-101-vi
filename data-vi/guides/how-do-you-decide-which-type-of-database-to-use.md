---
title: 'Cách chọn loại cơ sở dữ liệu'
description: 'Hướng dẫn chọn cơ sở dữ liệu phù hợp với nhu cầu cụ thể của bạn.'
image: "https://assets.bytebytego.com/diagrams/0160-database-types.jpg"
createdAt: "2024-02-17"
draft: false
categories:
  - database-and-storage
tags:
  - database selection
  - database types
---

![](https://assets.bytebytego.com/diagrams/0160-database-types.jpg)

Hiện có hàng trăm, thậm chí hàng nghìn cơ sở dữ liệu, như Oracle, MySQL, MariaDB, SQLite, PostgreSQL, Redis, ClickHouse, MongoDB, S3, Ceph, v.v. Bạn chọn kiến trúc cho hệ thống như thế nào? Tóm tắt ngắn của mình như sau:

## Các loại cơ sở dữ liệu

*   Cơ sở dữ liệu quan hệ: Gần như mọi thứ đều giải quyết được bằng chúng.

*   In-memory store: Tốc độ và dung lượng dữ liệu hạn chế khiến chúng lý tưởng cho các thao tác nhanh.

*   Cơ sở dữ liệu chuỗi thời gian: Lưu trữ và quản lý dữ liệu có timestamp.

*   Cơ sở dữ liệu đồ thị: Phù hợp với các quan hệ phức tạp giữa các đối tượng phi cấu trúc.

*   Document store: Tốt cho dữ liệu lớn bất biến.

*   Wide column store: Thường dùng cho big data, phân tích, báo cáo, v.v., cần dữ liệu phi chuẩn hoá.
