---
title: 'Top 4 thuật toán sharding dữ liệu được giải thích'
description: 'Khám phá các thuật toán sharding dữ liệu hàng đầu để quản lý dữ liệu hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0373-top-4-data-sharding-algorithms-explained.png"
createdAt: "2024-02-21"
draft: false
categories:
  - database-and-storage
tags:
  - "Data Sharding"
  - "Algorithms"
---

![](https://assets.bytebytego.com/diagrams/0373-top-4-data-sharding-algorithms-explained.png)

Chúng ta đang xử lý khối lượng dữ liệu khổng lồ. Thường thì chúng ta cần chia dữ liệu thành những phần nhỏ hơn, dễ quản lý hơn, gọi là "shard". Dưới đây là một số thuật toán sharding dữ liệu phổ biến:

## Sharding theo khoảng (Range-Based Sharding)

Cách này phân vùng dữ liệu dựa trên một khoảng giá trị. Ví dụ, dữ liệu khách hàng có thể được shard theo thứ tự alphabet của họ, hoặc dữ liệu giao dịch có thể được shard theo khoảng ngày.

## Sharding theo hash (Hash-Based Sharding)

Trong phương pháp này, một hàm hash được áp dụng lên shard key chọn từ dữ liệu (như customer ID hoặc transaction ID).

Cách này có xu hướng phân bố dữ liệu đều hơn giữa các shard so với sharding theo khoảng. Tuy nhiên, chúng ta cần chọn hàm hash phù hợp để tránh hash collision.

## Consistent Hashing

Đây là phần mở rộng của sharding theo hash giúp giảm ảnh hưởng của việc thêm hoặc bớt shard. Nó phân bố dữ liệu đều hơn và giảm thiểu lượng dữ liệu cần di chuyển khi thêm hoặc bớt shard.

## Sharding theo bucket ảo (Virtual Bucket Sharding)

Dữ liệu được ánh xạ vào các bucket ảo, và những bucket này sau đó được ánh xạ đến các shard vật lý. Ánh xạ hai cấp này cho phép quản lý và tái cân bằng shard linh hoạt hơn mà không cần di chuyển dữ liệu đáng kể.
