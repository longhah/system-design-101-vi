---
title: 'Vì sao Redis nhanh đến vậy?'
description: 'Khám phá những yếu tố then chốt đằng sau tốc độ vượt trội của Redis.'
image: "https://assets.bytebytego.com/diagrams/0422-why-is-redis-so-fast.png"
createdAt: '2024-03-07'
draft: false
categories:
  - caching-performance
tags:
  - "Redis"
  - "Performance"
---

![](https://assets.bytebytego.com/diagrams/0422-why-is-redis-so-fast.png)

Có 3 lý do chính như thể hiện trong sơ đồ trên.

*   Redis là database dựa trên RAM. Truy cập RAM nhanh hơn ít nhất 1000 lần so với truy cập đĩa ngẫu nhiên.

*   Redis tận dụng IO multiplexing và vòng lặp thực thi đơn luồng để có hiệu quả thực thi cao.

*   Redis tận dụng nhiều cấu trúc dữ liệu cấp thấp hiệu quả.
