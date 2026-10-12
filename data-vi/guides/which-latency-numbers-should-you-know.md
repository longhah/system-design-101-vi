---
title: 'Những con số độ trễ nào bạn nên biết?'
description: 'Các mốc độ trễ thiết yếu cho lập trình viên và người thiết kế hệ thống.'
image: "https://assets.bytebytego.com/diagrams/0250-latency-numbers.jpg"
createdAt: "2024-03-11"
draft: false
categories:
  - caching-performance
tags:
  - "latency"
  - "performance"
---

Xin lưu ý đây không phải những con số chính xác. Chúng dựa trên một số benchmark trực tuyến (các con số độ trễ của Jeff Dean cùng một vài nguồn khác).

![](https://assets.bytebytego.com/diagrams/0250-latency-numbers.jpg)

*   **Cache L1 và L2: 1 ns, 10 ns**

    Ví dụ: Chúng thường được tích hợp trên chip vi xử lý. Trừ khi bạn làm việc trực tiếp với phần cứng, bạn có lẽ không cần bận tâm về chúng.

*   **Truy cập RAM: 100 ns**

    Ví dụ: Cần khoảng 100 ns để đọc dữ liệu từ bộ nhớ. Redis là in-memory data store, nên cần khoảng 100 ns để đọc dữ liệu từ Redis.

*   **Gửi 1K byte qua mạng 1 Gbps: 10 us**

    Ví dụ: Cần khoảng 10 us để gửi 1KB dữ liệu từ Memcached qua mạng.

*   **Đọc từ SSD: 100 us**

    Ví dụ: RocksDB là một K/V store trên đĩa, nên độ trễ đọc khoảng 100 us trên SSD.

*   **Thao tác insert vào database: 1 ms**

    Ví dụ: Postgresql commit có thể mất 1ms. Database cần lưu dữ liệu, tạo index và flush log. Tất cả những thao tác này đều tốn thời gian.

*   **Gửi packet CA->Hà Lan->CA: 100 ms**

    Ví dụ: Nếu ta có một cuộc gọi Zoom đường dài, độ trễ có thể vào khoảng 100 ms.

*   **Chu kỳ retry/refresh: 1-10s**

    Ví dụ: Trong một hệ thống giám sát, khoảng thời gian refresh thường được đặt là 5~10 giây (giá trị mặc định trên Grafana).

## Ghi chú

1 ns = 10^-9 giây
1 us = 10^-6 giây = 1.000 ns
1 ms = 10^-3 giây = 1.000 us = 1.000.000 ns
