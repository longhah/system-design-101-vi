---
title: 'Time Series DB (TSDB) trong 20 dòng'
description: 'Tìm hiểu về Time Series Database (TSDB) và các ứng dụng của chúng.'
image: "https://assets.bytebytego.com/diagrams/0364-time-series-db-tsdb-in-20-lines.jpeg"
createdAt: "2024-02-07"
draft: false
categories:
  - database-and-storage
tags:
  - "Database"
  - "TimeSeries"
---

![](https://assets.bytebytego.com/diagrams/0364-time-series-db-tsdb-in-20-lines.jpeg)

**Time-Series DB** (TSDB) là gì? Nó khác gì so với Relational DB?

Sơ đồ trên cho thấy **data model nội bộ** của một Time-Series DB điển hình.

TSDB là một database được tối ưu cho dữ liệu chuỗi thời gian.

*   Từ góc nhìn của người dùng, dữ liệu trông tương tự bảng của relational DB. Nhưng ở hậu trường, bảng weather được lưu trong 4 TSM (Time-Structured Merge Tree) theo định dạng \[Measurement, Tag, Field Name].

*   Theo cách này, chúng ta có thể nhanh chóng tổng hợp và phân tích dữ liệu dựa trên thời gian và tag.

*   Cách dùng điển hình:

    *   Cập nhật giao dịch và dữ liệu thị trường trong một sàn
    *   Metrics của server
    *   Giám sát hiệu năng ứng dụng
    *   Dữ liệu mạng
    *   Dữ liệu cảm biến
    *   Sự kiện
    *   Luồng click
