---
title: 'Phân vùng dọc vs phân vùng ngang'
description: 'Khám phá các chiến lược phân vùng dọc và ngang trong cơ sở dữ liệu.'
image: "https://assets.bytebytego.com/diagrams/0402-vertical-partitioning-vs-horizontal-partitioning.png"
createdAt: "2024-01-30"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Database Partitioning"
  - "Sharding"
---

![](https://assets.bytebytego.com/diagrams/0402-vertical-partitioning-vs-horizontal-partitioning.png)

Trong nhiều ứng dụng quy mô lớn, dữ liệu được chia thành các partition có thể truy cập riêng biệt. Có hai chiến lược phân vùng dữ liệu điển hình.

*   Phân vùng dọc (vertical partitioning): nghĩa là một số cột được chuyển sang bảng mới. Mỗi bảng giữ nguyên số hàng nhưng ít cột hơn (xem sơ đồ dưới).

*   Phân vùng ngang (horizontal partitioning, thường gọi là sharding): chia một bảng thành nhiều bảng nhỏ hơn. Mỗi bảng là một kho dữ liệu riêng, giữ nguyên số cột nhưng ít hàng hơn (xem sơ đồ dưới).

Phân vùng ngang được dùng rộng rãi nên hãy cùng xem kỹ hơn.

## Thuật toán định tuyến

Thuật toán định tuyến quyết định partition (shard) nào lưu dữ liệu.

*   Sharding theo khoảng (range-based). Thuật toán này dùng các cột có thứ tự như số nguyên, long, timestamp để phân tách các hàng. Ví dụ, sơ đồ dưới dùng cột User ID để phân vùng theo khoảng: User ID 1 và 2 nằm ở shard 1, User ID 3 và 4 nằm ở shard 2.

*   Sharding theo hash. Thuật toán này áp dụng hàm băm lên một hoặc nhiều cột để quyết định hàng nào vào bảng nào. Ví dụ, sơ đồ dưới dùng **User ID mod 2** làm hàm băm. User ID 1 và 3 nằm ở shard 1, User ID 2 và 4 nằm ở shard 2.

## Lợi ích

*   Hỗ trợ mở rộng ngang. Sharding tạo điều kiện thêm nhiều máy để phân tán tải.

*   Rút ngắn thời gian phản hồi. Bằng cách chia một bảng thành nhiều bảng, truy vấn chỉ đi qua ít hàng hơn và trả kết quả nhanh hơn nhiều.

## Hạn chế

*   Thao tác order by phức tạp hơn. Thông thường, chúng ta cần lấy dữ liệu từ các shard khác nhau rồi sắp xếp trong code ứng dụng.

*   Phân bố không đều. Một số shard có thể chứa nhiều dữ liệu hơn các shard khác (còn gọi là hotspot).
