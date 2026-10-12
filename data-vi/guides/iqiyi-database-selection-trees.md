---
title: 'Cây quyết định chọn cơ sở dữ liệu của iQIYI'
description: 'Khám phá quy trình chọn cơ sở dữ liệu quan hệ và NoSQL của iQIYI.'
image: "https://assets.bytebytego.com/diagrams/0215-how-to-choose-db.png"
createdAt: "2024-03-01"
draft: false
categories:
  - database-and-storage
tags:
  - database selection
  - iQIYI
---

![](https://assets.bytebytego.com/diagrams/0215-how-to-choose-db.png)

Một bức hình đáng giá ngàn lời nói.

iQIYI là một trong những trang video trực tuyến lớn nhất thế giới, với hơn 500 triệu người dùng hoạt động hàng tháng. Hãy cùng xem họ chọn cơ sở dữ liệu quan hệ và NoSQL như thế nào.

Các cơ sở dữ liệu sau đây được dùng tại iQIYI:

*   MySQL
*   Redis
*   TiDB: cơ sở dữ liệu phân tán xử lý hỗn hợp giao dịch/phân tích (HTAP)
*   Couchbase: cơ sở dữ liệu NoSQL dạng tài liệu đa mô hình phân tán
*   TokuDB: storage engine mã nguồn mở cho MySQL và MariaDB.
*   Các hệ thống phân tích dữ liệu lớn, như Hive và Impala
*   Các cơ sở dữ liệu khác, như MongoDB, HiGraph và TiKV

Những cây quyết định dưới đây giải thích cách họ chọn một cơ sở dữ liệu.
