---
title: 'B-Tree và LSM-Tree'
description: 'Khám phá sự khác biệt giữa cấu trúc dữ liệu B-Tree và LSM-Tree.'
image: "https://assets.bytebytego.com/diagrams/0091-btree-lsm.png"
createdAt: "2024-02-16"
draft: false
categories:
  - database-and-storage
tags:
  - "Data Structures"
  - "Databases"
---

![a close up of a chart](https://assets.bytebytego.com/diagrams/0091-btree-lsm.png)

## B-Tree

B-Tree là cấu trúc dữ liệu đánh chỉ mục được dùng rộng rãi nhất trong hầu hết cơ sở dữ liệu quan hệ.

Đơn vị lưu trữ thông tin cơ bản trong B-Tree thường gọi là "page". Tra cứu một khoá là lần theo các khoảng khoá cho đến khi tìm thấy giá trị thực.

## LSM-Tree

LSM-Tree (Log-Structured Merge Tree) được nhiều cơ sở dữ liệu NoSQL dùng rộng rãi, như Cassandra, LevelDB và RocksDB.

LSM-tree duy trì các cặp key-value và lưu xuống đĩa bằng Sorted Strings Table (SSTable), trong đó các khoá được sắp xếp.

Các segment Level 0 được gộp định kỳ vào các segment Level 1. Quá trình này gọi là **compaction.**

Khác biệt lớn nhất có lẽ là:

*   B-Tree đọc nhanh hơn

*   LSM-Tree ghi nhanh
