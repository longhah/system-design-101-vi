---
title: 'Trực quan hoá một truy vấn SQL'
description: 'Hiểu thứ tự logic của các thao tác trong một truy vấn SQL.'
image: "https://assets.bytebytego.com/diagrams/0114-sql-query-logical-order.png"
createdAt: "2024-03-14"
draft: false
categories:
  - computer-fundamentals
tags:
  - "SQL"
  - "Databases"
---

![Visualizing a SQL Query](https://assets.bytebytego.com/diagrams/0114-sql-query-logical-order.png)

Câu lệnh SQL được hệ cơ sở dữ liệu thực thi qua nhiều bước, bao gồm:

*   Phân tích câu lệnh SQL và kiểm tra tính hợp lệ

*   Chuyển SQL thành biểu diễn nội bộ, chẳng hạn đại số quan hệ

*   Tối ưu biểu diễn nội bộ và tạo execution plan tận dụng thông tin index

*   Thực thi plan và trả về kết quả
