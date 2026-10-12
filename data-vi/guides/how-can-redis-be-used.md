---
title: 'Redis có thể được dùng như thế nào?'
description: 'Khám phá nhiều trường hợp dùng Redis ngoài caching.'
image: "https://assets.bytebytego.com/diagrams/0388-how-can-redis-be-used.png"
createdAt: "2024-03-06"
draft: false
categories:
  - caching-performance
tags:
  - Redis
  - Use Cases
---

![](https://assets.bytebytego.com/diagrams/0388-how-can-redis-be-used.png)

Redis không chỉ dùng để caching.

Redis có thể dùng trong nhiều tình huống như trong sơ đồ.

*   **Session**

    Ta có thể dùng Redis để chia sẻ dữ liệu session người dùng giữa các dịch vụ khác nhau.

*   **Cache**

    Ta có thể dùng Redis để cache đối tượng hoặc trang, đặc biệt là dữ liệu hotspot.

*   **Khoá phân tán (Distributed lock)**

    Ta có thể dùng Redis string để lấy khoá giữa các dịch vụ phân tán.

*   **Bộ đếm (Counter)**

    Ta có thể đếm số lượt thích hoặc lượt đọc của bài viết.

*   **Rate limiter**

    Ta có thể áp dụng rate limiter cho một số IP người dùng.

*   **Bộ sinh ID toàn cục**

    Ta có thể dùng Redis Int làm ID toàn cục.

*   **Giỏ hàng**

    Ta có thể dùng Redis Hash để biểu diễn các cặp key-value trong giỏ hàng.

*   **Tính tỷ lệ giữ chân người dùng**

    Ta có thể dùng Bitmap để biểu diễn việc người dùng đăng nhập hằng ngày và tính tỷ lệ giữ chân.

*   **Message queue**

    Ta có thể dùng List cho message queue.

*   **Xếp hạng**

    Ta có thể dùng ZSet để sắp xếp bài viết.
