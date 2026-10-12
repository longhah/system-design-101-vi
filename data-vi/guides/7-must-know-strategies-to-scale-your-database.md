---
title: '7 chiến lược phải biết để mở rộng cơ sở dữ liệu'
description: 'Khám phá 7 chiến lược chính để mở rộng cơ sở dữ liệu hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0161-database-scaling-cheatsheet.png"
createdAt: "2024-03-15"
draft: false
categories:
  - database-and-storage
tags:
  - "database scaling"
  - "database optimization"
---

![](https://assets.bytebytego.com/diagrams/0161-database-scaling-cheatsheet.png)

## 1. Đánh chỉ mục (Indexing)

Kiểm tra các mẫu truy vấn của ứng dụng và tạo chỉ mục phù hợp.

## 2. Materialized View

Tính trước kết quả của các truy vấn phức tạp và lưu lại để truy cập nhanh hơn.

## 3. Phi chuẩn hoá (Denormalization)

Giảm các phép join phức tạp để cải thiện hiệu năng truy vấn.

## 4. Mở rộng theo chiều dọc

Tăng sức mạnh máy chủ cơ sở dữ liệu bằng cách thêm CPU, RAM hoặc dung lượng lưu trữ.

## 5. Caching

Lưu dữ liệu được truy cập thường xuyên vào tầng lưu trữ nhanh hơn để giảm tải cho cơ sở dữ liệu.

## 6. Replication

Tạo các bản sao của cơ sở dữ liệu chính trên các máy chủ khác nhau để mở rộng khả năng đọc.

## 7. Sharding

Chia các bảng cơ sở dữ liệu thành các phần nhỏ hơn và phân tán trên các máy chủ. Dùng để mở rộng cả ghi lẫn đọc.
