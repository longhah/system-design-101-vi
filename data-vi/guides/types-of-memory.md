---
title: 'Các loại bộ nhớ'
description: 'Khám phá hệ thống phân cấp các loại bộ nhớ, từ register đến lưu trữ từ xa.'
image: "https://assets.bytebytego.com/diagrams/0045-memory-types.png"
createdAt: "2024-02-19"
draft: false
categories:
  - database-and-storage
tags:
  - "Memory Management"
  - "System Architecture"
---

![Types of Memory](https://assets.bytebytego.com/diagrams/0045-memory-types.png)

Các loại bộ nhớ khác nhau về tốc độ, dung lượng và chức năng, tạo nên kiến trúc nhiều tầng cân bằng giữa chi phí và nhu cầu truy cập dữ liệu nhanh.

Bằng cách nắm rõ vai trò và khả năng của từng loại bộ nhớ, developer và kiến trúc sư hệ thống có thể thiết kế hệ thống tận dụng hiệu quả thế mạnh của mỗi tầng lưu trữ, từ đó cải thiện hiệu năng tổng thể và trải nghiệm người dùng.

Một số loại bộ nhớ phổ biến:

*   **Register:** Bộ nhớ siêu nhỏ, cực nhanh nằm trong CPU để truy cập dữ liệu tức thời.

*   **Cache:** Bộ nhớ nhỏ, nhanh, đặt gần CPU để tăng tốc truy xuất dữ liệu.

*   **Bộ nhớ chính (RAM):** Lưu trữ chính, lớn hơn, dành cho các chương trình và dữ liệu đang thực thi.

*   **Ổ cứng thể rắn (SSD):** Lưu trữ nhanh, đáng tin cậy, không có bộ phận chuyển động, dùng cho dữ liệu lâu dài.

*   **Ổ cứng cơ (HDD):** Ổ đĩa cơ khí với dung lượng lớn dùng để lưu trữ dài hạn.

*   **Lưu trữ thứ cấp từ xa:** Lưu trữ ngoài site để sao lưu và lưu trữ dữ liệu, truy cập được qua mạng.
