---
title: '8 cấu trúc dữ liệu đứng sau cơ sở dữ liệu của bạn'
description: 'Khám phá 8 cấu trúc dữ liệu chính giúp cơ sở dữ liệu hoạt động hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0181-eight-ds-db.jpg"
createdAt: "2024-03-02"
draft: false
categories:
  - database-and-storage
tags:
  - Data Structures
  - Databases
---

![](https://assets.bytebytego.com/diagrams/0181-eight-ds-db.jpg)

Câu trả lời sẽ khác nhau tuỳ trường hợp sử dụng. Dữ liệu có thể được đánh chỉ mục trong bộ nhớ hoặc trên đĩa. Tương tự, định dạng dữ liệu cũng đa dạng, như số, chuỗi, toạ độ địa lý, v.v. Hệ thống có thể ghi nhiều hoặc đọc nhiều. Tất cả những yếu tố này ảnh hưởng đến lựa chọn định dạng chỉ mục cơ sở dữ liệu của bạn.

Sau đây là một số cấu trúc dữ liệu phổ biến nhất dùng để đánh chỉ mục dữ liệu:

*   **Skiplist:** loại chỉ mục trong bộ nhớ phổ biến. Được dùng trong Redis

*   **Hash index:** cách triển khai rất phổ biến của cấu trúc dữ liệu "Map" (hay "Collection")

*   **SSTable:** cách triển khai "Map" bất biến trên đĩa

*   **LSM tree:** Skiplist + SSTable. Thông lượng ghi cao

*   **B-tree:** giải pháp dựa trên đĩa. Hiệu năng đọc/ghi ổn định

*   **Inverted index (chỉ mục đảo ngược):** dùng để đánh chỉ mục tài liệu. Được dùng trong Lucene

*   **Suffix tree:** để tìm kiếm mẫu chuỗi

*   **R-tree:** tìm kiếm đa chiều, như tìm láng giềng gần nhất

Đây không phải danh sách đầy đủ các loại chỉ mục cơ sở dữ liệu.
