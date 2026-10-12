---
title: 'Top 9 phương thức HTTP request'
description: 'Khám phá top 9 phương thức HTTP request với giải thích rõ ràng.'
image: 'https://assets.bytebytego.com/diagrams/0371-top-9-http-request-methods.png'
createdAt: '2024-02-27'
draft: false
categories:
  - api-web-development
tags:
  - HTTP
  - API
---

![](https://assets.bytebytego.com/diagrams/0371-top-9-http-request-methods.png)

GET, POST, PUT... Các "động từ" HTTP phổ biến trong một hình.

*   **HTTP GET**

    Truy xuất một tài nguyên từ server. Nó có tính idempotent. Nhiều yêu cầu giống nhau sẽ trả về cùng kết quả.
*   **HTTP PUT**

    Cập nhật hoặc tạo một tài nguyên. Nó có tính idempotent. Nhiều yêu cầu giống nhau sẽ cập nhật cùng một tài nguyên.
*   **HTTP POST**

    Được dùng để tạo tài nguyên mới. Nó không có tính idempotent, nên hai POST giống nhau sẽ tạo tài nguyên trùng lặp.
*   **HTTP DELETE**

    Được dùng để xoá một tài nguyên. Nó có tính idempotent. Nhiều yêu cầu giống nhau sẽ xoá cùng một tài nguyên.
*   **HTTP PATCH**

    Phương thức PATCH áp dụng các thay đổi một phần lên một tài nguyên.
*   **HTTP HEAD**

    Phương thức HEAD yêu cầu một phản hồi giống hệt yêu cầu GET nhưng không có phần body của phản hồi.
*   **HTTP CONNECT**

    Phương thức CONNECT thiết lập một tunnel đến server được xác định bởi tài nguyên đích.
*   **HTTP OPTIONS**

    Mô tả các tuỳ chọn giao tiếp cho tài nguyên đích.
*   **HTTP TRACE**

    Thực hiện kiểm tra vòng lặp message dọc theo đường đi đến tài nguyên đích.
