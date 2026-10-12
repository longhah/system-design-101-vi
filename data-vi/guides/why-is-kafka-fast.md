---
title: 'Vì sao Kafka nhanh?'
description: 'Khám phá những lựa chọn thiết kế then chốt đằng sau hiệu năng cao của Kafka.'
image: "https://assets.bytebytego.com/diagrams/0424-why-is-kafka-fast.jpg"
createdAt: "2024-02-05"
draft: false
categories:
  - database-and-storage
tags:
  - "Kafka"
  - "Performance"
---

![Không có mô tả thay thế cho hình ảnh này](https://assets.bytebytego.com/diagrams/0424-why-is-kafka-fast.jpg)

Có nhiều quyết định thiết kế đóng góp vào hiệu năng của Kafka. Trong bài viết này, chúng ta sẽ tập trung vào hai yếu tố mà chúng tôi cho là quan trọng nhất.

## Sequential I/O

Yếu tố đầu tiên là việc Kafka dựa vào Sequential I/O.

## Zero Copy

Lựa chọn thiết kế thứ hai mang lại lợi thế hiệu năng cho Kafka là sự tập trung vào hiệu quả: nguyên lý zero copy.

Sơ đồ trên minh hoạ cách dữ liệu được truyền giữa producer và consumer, và zero-copy nghĩa là gì.

*   Bước 1.1 - 1.3: Producer ghi dữ liệu xuống đĩa
*   Bước 2: Consumer đọc dữ liệu không dùng zero-copy
    *   2.1: Dữ liệu được nạp từ đĩa vào OS cache
    *   2.2 Dữ liệu được copy từ OS cache sang ứng dụng Kafka
    *   2.3 Ứng dụng Kafka copy dữ liệu vào socket buffer
    *   2.4 Dữ liệu được copy từ socket buffer sang network card
    *   2.5 Network card gửi dữ liệu ra cho consumer
*   Bước 3: Consumer đọc dữ liệu với zero-copy
    *   3.1: Dữ liệu được nạp từ đĩa vào OS cache
    *   3.2 OS cache copy trực tiếp dữ liệu sang network card qua lệnh sendfile()
    *   3.3 Network card gửi dữ liệu ra cho consumer

Zero copy là một đường tắt giúp tiết kiệm nhiều lần copy dữ liệu giữa application context và kernel context.
