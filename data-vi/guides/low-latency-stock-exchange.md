---
title: 'Sàn giao dịch chứng khoán độ trễ thấp'
description: 'Khám phá kiến trúc của một hệ thống sàn giao dịch chứng khoán độ trễ thấp.'
image: "https://assets.bytebytego.com/diagrams/0265-low-latency-stock-exchange.jpg"
createdAt: "2024-02-26"
draft: false
categories:
  - caching-performance
tags:
  - "Low Latency"
  - "Stock Exchange"
---

![](https://assets.bytebytego.com/diagrams/0265-low-latency-stock-exchange.jpg)

Làm thế nào một sàn giao dịch chứng khoán hiện đại đạt được **độ trễ micro-giây**? Nguyên tắc là:

**Làm ít việc hơn trên đường đi tới hạn (critical path)**

*   Ít tác vụ hơn trên critical path

*   Ít thời gian hơn cho mỗi tác vụ

*   Ít chặng mạng (network hop) hơn

*   Ít sử dụng ổ đĩa hơn

Với sàn giao dịch chứng khoán, critical path là:

*   **bắt đầu**: một lệnh đi vào order manager

*   các bước kiểm tra rủi ro bắt buộc

*   lệnh được khớp và kết quả khớp lệnh được gửi trả lại

*   **kết thúc**: kết quả khớp lệnh đi ra khỏi order manager

Những tác vụ không quan trọng khác nên được loại bỏ khỏi critical path.

Chúng tôi đưa ra một thiết kế như trong sơ đồ:

*   triển khai tất cả thành phần trên một server khổng lồ duy nhất (không dùng container)

*   dùng bộ nhớ chia sẻ làm event bus để các thành phần giao tiếp với nhau, không dùng ổ cứng

*   những thành phần then chốt như Order Manager và Matching Engine chạy đơn luồng trên critical path, và mỗi thành phần được ghim (pin) vào một CPU để **không có chuyển ngữ cảnh (context switch)** và **không dùng khóa (lock)**

*   vòng lặp ứng dụng đơn luồng thực thi các tác vụ lần lượt theo thứ tự

*   các thành phần khác lắng nghe trên event bus và phản ứng tương ứng
