---
title: 'Giải thích về database lock'
description: 'Khám phá các loại database lock khác nhau và chức năng của chúng.'
image: "https://assets.bytebytego.com/diagrams/0022-9-types-of-database-locks.png"
createdAt: "2024-03-10"
draft: false
categories:
  - database-and-storage
tags:
  - "Database Locking"
  - "Concurrency Control"
---

![](https://assets.bytebytego.com/diagrams/0022-9-types-of-database-locks.png)

Trong quản trị cơ sở dữ liệu, lock là cơ chế ngăn truy cập đồng thời vào dữ liệu nhằm đảm bảo tính toàn vẹn và nhất quán dữ liệu.

## Các loại lock phổ biến

Dưới đây là các loại lock phổ biến được dùng trong cơ sở dữ liệu:

*   **Shared Lock (S Lock)**

    Cho phép nhiều giao dịch đọc một tài nguyên cùng lúc nhưng không được sửa đổi nó. Các giao dịch khác cũng có thể lấy shared lock trên cùng tài nguyên đó.

*   **Exclusive Lock (X Lock)**

    Cho phép một giao dịch vừa đọc vừa sửa đổi một tài nguyên. Không giao dịch nào khác có thể lấy bất kỳ loại lock nào trên cùng tài nguyên khi exclusive lock đang được giữ.

*   **Update Lock (U Lock)**

    Được dùng để ngăn tình huống deadlock khi một giao dịch có ý định cập nhật tài nguyên.

*   **Schema Lock**

    Được dùng để bảo vệ cấu trúc của các object trong cơ sở dữ liệu.

*   **Bulk Update Lock (BU Lock)**

    Được dùng trong các thao tác bulk insert để cải thiện hiệu năng bằng cách giảm số lượng lock cần thiết.

*   **Key-Range Lock**

    Được dùng với dữ liệu đã đánh index để ngăn phantom read (chèn hàng mới vào một khoảng mà giao dịch đã đọc).

*   **Row-Level Lock**

    Khoá một hàng cụ thể trong bảng, cho phép các hàng khác được truy cập đồng thời.

*   **Page-Level Lock**

    Khoá một page cụ thể (khối dữ liệu có kích thước cố định) trong cơ sở dữ liệu.

*   **Table-Level Lock**

    Khoá toàn bộ một bảng. Cách này dễ triển khai nhưng có thể làm giảm tính đồng thời đáng kể.
