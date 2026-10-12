---
title: 'Big Key ảnh hưởng thế nào đến Redis Persistence'
description: 'Khám phá ảnh hưởng của key lớn lên các chế độ lưu trữ AOF của Redis.'
image: "https://assets.bytebytego.com/diagrams/0085-big-keys.png"
createdAt: "2024-02-17"
draft: false
categories:
  - caching-performance
tags:
  - "Redis"
  - "Persistence"
---

![](https://assets.bytebytego.com/diagrams/0085-big-keys.png)

Ta gọi key chứa lượng dữ liệu lớn là big key. Ví dụ, kích thước key là 5 MB.

Sơ đồ cho thấy big key ảnh hưởng thế nào đến lưu trữ AOF (Append-Only-File) của Redis.

Có ba chế độ khi bật lưu trữ AOF:

*   Always - ghi đồng bộ dữ liệu xuống đĩa mỗi khi có cập nhật dữ liệu trong bộ nhớ.

*   EverySec - ghi xuống đĩa mỗi giây.

*   No - Redis không kiểm soát khi nào dữ liệu được ghi xuống đĩa. Thay vào đó, hệ điều hành quyết định khi nào ghi.

## Phân tích ảnh hưởng của big key thế nào?

Redis ghi key vào bộ nhớ trước, rồi gọi write() để ghi dữ liệu vào kernel buffer cache. Sau đó fsync() đẩy toàn bộ dữ liệu đã sửa trong core của tệp xuống thiết bị đĩa. Có 3 chế độ.

Ở chế độ "Always", nó gọi fsync() đồng bộ. Nếu cần cập nhật một big key, main thread sẽ bị chặn vì phải chờ ghi xong.

"EverySec" khởi chạy tác vụ hẹn giờ nền để gọi fsync() mỗi giây, nên big key không ảnh hưởng đến main thread của Redis.

Chế độ "No" không bao giờ gọi fsync(). Việc này do hệ điều hành quyết định. Big key không ảnh hưởng đến main thread.
