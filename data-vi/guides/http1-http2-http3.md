---
title: 'HTTP/1 -> HTTP/2 -> HTTP/3'
description: 'Khám phá quá trình tiến hóa của HTTP: từ HTTP/1 tới HTTP/3 mới nhất.'
image: 'https://assets.bytebytego.com/diagrams/0101-http-1-http-2-http-3.png'
createdAt: '2024-03-02'
draft: false
categories:
  - api-web-development
tags:
  - HTTP
  - Protocols
---

![](https://assets.bytebytego.com/diagrams/0101-http-1-http-2-http-3.png)

HTTP 1 ra đời năm 1996, ngay năm sau là HTTP 1.1. Năm 2015, HTTP 2 xuất hiện và đến 2019 chúng ta có HTTP 3.

Qua mỗi lần lặp, giao thức này lại tiến hóa theo những cách mới mẻ và thú vị.

*   **HTTP 1** (và các phiên bản phụ) giới thiệu những tính năng như kết nối liên tục (persistent connection), pipelining và khái niệm header. Giao thức này được xây dựng trên nền TCP và mang lại cách giao tiếp đáng tin cậy qua World Wide Web. Nó vẫn được dùng dù đã hơn 25 năm tuổi.
*   **HTTP 2** mang đến các tính năng mới như multiplexing, ưu tiên luồng (stream prioritization), server push và nén HPACK. Tuy nhiên, nó vẫn dùng TCP làm giao thức nền.
*   **HTTP 3** dùng QUIC của Google, vốn được xây dựng trên nền UDP. Nói cách khác, HTTP 3 đã rời bỏ TCP.
