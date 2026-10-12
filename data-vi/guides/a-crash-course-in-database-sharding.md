---
title: 'Khoá học cấp tốc về Database Sharding'
description: 'Tìm hiểu database sharding: khái niệm, kỹ thuật và cách triển khai.'
image: "https://assets.bytebytego.com/diagrams/0065-a-crash-course-on-database-sharding.png"
createdAt: "2024-03-04"
draft: false
categories:
  - database-and-storage
tags:
  - "database"
  - "sharding"
---

![](https://assets.bytebytego.com/diagrams/0065-a-crash-course-on-database-sharding.png)

## Database Sharding là gì?

Database sharding là một dạng phân vùng cơ sở dữ liệu, chia các cơ sở dữ liệu rất lớn thành các phần nhỏ hơn, nhanh hơn, dễ quản lý hơn gọi là data shard. Từ shard nghĩa là một mảnh nhỏ của thứ gì đó lớn hơn.

Sharding còn được gọi là phân vùng ngang (horizontal partitioning). Mỗi shard chứa một phần dữ liệu, và tất cả các shard cùng nhau chứa toàn bộ dữ liệu.

## Vì sao cần Sharding?

Sharding được triển khai để giải quyết các vấn đề sau:

*   **Quá nhiều dữ liệu trên một máy**: Một máy chủ cơ sở dữ liệu đơn lẻ chỉ xử lý được một lượng dữ liệu nhất định.

*   **Quá nhiều yêu cầu trên một máy**: Một máy chủ cơ sở dữ liệu đơn lẻ chỉ xử lý được một lượng yêu cầu nhất định.

*   **Độ trễ cao**: Khi dữ liệu tăng, độ trễ truy vấn tăng theo.

## Sharding hoạt động thế nào

Sharding là chia một cơ sở dữ liệu thành nhiều phần độc lập (shard) và phân phối chúng trên các máy chủ hoặc máy khác nhau. Mỗi shard chứa một tập con dữ liệu, và tất cả các shard cùng nhau giữ toàn bộ tập dữ liệu.

### Sharding Key

Sharding key là một cột trong bảng cơ sở dữ liệu xác định cách dữ liệu được phân phối giữa các shard. Thuật toán sharding dùng sharding key để quyết định một dòng dữ liệu cụ thể nên lưu ở shard nào.

### Thuật toán sharding

Thuật toán sharding là logic xác định một dòng dữ liệu cụ thể nên lưu ở shard nào. Thuật toán sharding dùng sharding key để đưa ra quyết định này.

Một số thuật toán sharding phổ biến:

*   **Range-based sharding**: Dữ liệu được chia thành các khoảng dựa trên sharding key. Ví dụ, người dùng có ID từ 1 đến 1000 có thể lưu ở shard 1, người dùng có ID từ 1001 đến 2000 ở shard 2, v.v.

*   **Hash-based sharding**: Áp dụng hàm băm lên sharding key để xác định shard. Ví dụ: `shard_id = hash(user_id) % num_shards`.

*   **Directory-based sharding**: Dùng bảng tra cứu (hay directory) để ánh xạ sharding key tới vị trí shard.

## Các cách tiếp cận Sharding

*   **Sharding ở cấp ứng dụng**: Ứng dụng chịu trách nhiệm xác định shard nào được dùng cho mỗi truy vấn.

*   **Middleware sharding**: Một tầng middleware nằm giữa ứng dụng và cơ sở dữ liệu và xử lý logic sharding.

*   **Sharding gốc của cơ sở dữ liệu**: Bản thân hệ cơ sở dữ liệu cung cấp khả năng sharding.

## Thách thức của Sharding

*   **Độ phức tạp tăng**: Sharding làm tăng độ phức tạp cho hạ tầng cơ sở dữ liệu và code ứng dụng.

*   **Phân phối dữ liệu**: Chọn đúng sharding key và thuật toán là then chốt để phân phối dữ liệu đều và có hiệu năng tốt.

*   **Join và giao dịch**: Thực hiện join và giao dịch giữa các shard có thể khó và có thể cần quản lý giao dịch phân tán.

*   **Resharding**: Thay đổi sơ đồ sharding sau khi cơ sở dữ liệu đã được shard có thể là quá trình phức tạp và tốn thời gian.
