---
title: 'Câu lệnh SQL được thực thi trong database như thế nào'
description: 'Khám phá các bước thực thi câu lệnh SQL trong một hệ quản trị cơ sở dữ liệu.'
image: "https://assets.bytebytego.com/diagrams/0340-sql-execution-order-in-db.jpeg"
createdAt: "2024-02-23"
draft: false
categories:
  - database-and-storage
tags:
  - SQL
  - Database Internals
---

![](https://assets.bytebytego.com/diagrams/0340-sql-execution-order-in-db.jpeg)

Sơ đồ trên cho thấy quá trình. Lưu ý rằng kiến trúc của các database khác nhau là khác nhau, sơ đồ chỉ minh hoạ một số thiết kế phổ biến.

## Bước 1 - Transport Layer

Câu lệnh SQL được gửi đến database qua một giao thức tầng transport (ví dụ TCP).

## Bước 2 - Command Parser

Câu lệnh SQL được gửi đến command parser, nơi nó trải qua phân tích cú pháp và ngữ nghĩa, sau đó một query tree được sinh ra.

## Bước 3 - Optimizer

Query tree được gửi đến optimizer. Optimizer tạo ra một execution plan.

## Bước 4 - Executor

Execution plan được gửi đến executor. Executor truy xuất dữ liệu từ quá trình thực thi.

## Bước 5 - Access Methods

Access methods cung cấp logic lấy dữ liệu cần thiết cho việc thực thi, truy xuất dữ liệu từ storage engine.

## Bước 6 - Buffer Manager (truy vấn chỉ đọc)

Access methods quyết định câu lệnh SQL có phải chỉ đọc hay không. Nếu truy vấn chỉ đọc (câu lệnh SELECT), nó được chuyển đến buffer manager để xử lý tiếp. Buffer manager tìm dữ liệu trong cache hoặc file dữ liệu.

## Bước 7 - Transaction Manager (UPDATE/INSERT)

Nếu câu lệnh là UPDATE hoặc INSERT, nó được chuyển đến transaction manager để xử lý tiếp.

## Bước 8 - Lock Manager

Trong một transaction, dữ liệu ở trạng thái khoá. Điều này được đảm bảo bởi lock manager. Nó cũng đảm bảo các thuộc tính ACID của transaction.
