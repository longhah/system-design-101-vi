---
title: 'Redis lưu trữ dữ liệu bền vững như thế nào?'
description: 'Khám phá cách Redis lưu trữ dữ liệu bền vững: AOF, RDB và cách kết hợp.'
image: "https://assets.bytebytego.com/diagrams/0214-how-redis-presists-data.png"
createdAt: "2024-03-05"
draft: false
categories:
  - caching-performance
tags:
  - "Redis"
  - "Data Persistence"
---

![](https://assets.bytebytego.com/diagrams/0214-how-redis-presists-data.png)

Redis là database in-memory. Nếu server gặp sự cố, dữ liệu sẽ mất.

Sơ đồ trên cho thấy hai cách lưu dữ liệu Redis bền vững trên đĩa:

1. AOF (Append-Only File)
2. RDB (Redis Database)

Lưu ý rằng việc lưu dữ liệu bền vững không nằm trên đường đi tới hạn và không chặn tiến trình ghi trong Redis.

## AOF (Append-Only File)

Khác với write-ahead log, log AOF của Redis là write-after log. Redis thực thi lệnh để sửa dữ liệu trong bộ nhớ trước, rồi mới ghi vào file log. Log AOF ghi lại các lệnh thay vì dữ liệu. Thiết kế dựa trên sự kiện giúp việc khôi phục dữ liệu đơn giản hơn. Ngoài ra, AOF ghi lệnh sau khi lệnh đã được thực thi trong bộ nhớ, nên nó không chặn thao tác ghi hiện tại.

## RDB (Redis Database)

Hạn chế của AOF là nó lưu các lệnh thay vì dữ liệu. Khi dùng log AOF để khôi phục, toàn bộ log phải được quét. Khi log lớn, Redis mất nhiều thời gian để khôi phục. Vì vậy Redis cung cấp một cách lưu dữ liệu bền vững khác - RDB.

RDB ghi lại ảnh chụp (snapshot) dữ liệu tại những thời điểm cụ thể. Khi cần khôi phục server, snapshot dữ liệu có thể được nạp trực tiếp vào bộ nhớ để khôi phục nhanh.

Bước 1: Main thread fork tiến trình con 'bgsave', tiến trình này chia sẻ toàn bộ dữ liệu trong bộ nhớ của main thread. 'bgsave' đọc dữ liệu từ main thread và ghi vào file RDB.

Bước 2 và 3: Nếu main thread sửa dữ liệu, một bản sao của dữ liệu được tạo ra.

Bước 4 và 5: Main thread sau đó thao tác trên bản sao dữ liệu. Trong lúc đó, tiến trình con 'bgsave' tiếp tục ghi dữ liệu vào file RDB.

## Cách kết hợp

Thường trong hệ thống production, ta có thể chọn cách kết hợp, dùng RDB để ghi snapshot dữ liệu định kỳ và dùng AOF để ghi các lệnh kể từ snapshot gần nhất.
