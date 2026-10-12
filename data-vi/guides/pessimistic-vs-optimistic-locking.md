---
title: 'Pessimistic vs Optimistic Locking'
description: 'Khám phá các chiến lược khoá bi quan và lạc quan cho tính nhất quán của dữ liệu.'
image: "https://assets.bytebytego.com/diagrams/0301-pessimistic-vs-optimistic-locking.png"
createdAt: "2024-01-29"
draft: false
categories:
  - database-and-storage
tags:
  - "Concurrency Control"
  - "Database Transactions"
---

![](https://assets.bytebytego.com/diagrams/0301-pessimistic-vs-optimistic-locking.png)

Lock là yếu tố thiết yếu để duy trì tính nhất quán và toàn vẹn dữ liệu trong môi trường nhiều người dùng. Chúng ngăn các sửa đổi đồng thời có thể dẫn đến dữ liệu không nhất quán.

Pessimistic locking giả định rằng xung đột sẽ xảy ra và khoá dữ liệu trước khi thực hiện bất kỳ thay đổi nào. Nó ngăn người dùng khác truy cập và cập nhật dữ liệu cho đến khi lock được giải phóng.

Optimistic locking giả định rằng xung đột là hiếm. Nó cho phép nhiều người dùng truy cập dữ liệu đồng thời và kiểm tra xung đột khi các thay đổi được commit. Nếu phát hiện xung đột, thao tác sẽ bị rollback.

## Thực hành tốt nhất

Dưới đây là một số thực hành tốt nhất cần cân nhắc:

*   Giữ lock trong thời gian ngắn nhất có thể để giảm tranh chấp.
*   Áp dụng lock ở mức chi tiết nhất như theo row thay vì theo table.
*   Triển khai logic retry cho các transaction thất bại do xung đột.
*   Pessimistic locking tốt hơn cho tính toàn vẹn dữ liệu nhưng có thể ảnh hưởng đến hiệu năng.
*   Optimistic locking tốt hơn cho hiệu quả và hiệu năng.
