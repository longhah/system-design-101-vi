---
title: 'Di trú dữ liệu mượt mà với Avro'
description: 'Tìm hiểu cách Apache Avro hỗ trợ di trú dữ liệu mượt mà với schema evolution.'
image: "https://assets.bytebytego.com/diagrams/0080-avro.png"
createdAt: "2024-02-01"
draft: false
categories:
  - database-and-storage
tags:
  - "Data Migration"
  - "Apache Avro"
---

![](https://assets.bytebytego.com/diagrams/0080-avro.png)

Làm sao chúng ta đảm bảo được điều gì khi thực hiện di trú dữ liệu? Sơ đồ trên cho thấy cách Apache Avro quản lý schema evolution trong quá trình di trú dữ liệu.

Avro ra đời năm 2009, ban đầu là một dự án con của Apache Hadoop nhằm giải quyết hạn chế của Thrift trong các use case của Hadoop. Avro chủ yếu được dùng cho hai việc: serialization dữ liệu và RPC.

Các điểm chính trong sơ đồ:

*   Chúng ta có thể export dữ liệu ra **object container file**, nơi schema nằm cùng với các data block. Avro **tạo schema một cách động** dựa trên các cột, nên nếu schema thay đổi, một schema mới được tạo và lưu cùng dữ liệu mới.

*   Khi các file đã export được nạp vào một kho dữ liệu khác (ví dụ teradata), bất kỳ ai cũng có thể đọc schema và biết cách đọc dữ liệu. Dữ liệu cũ và dữ liệu mới đều có thể được di trú thành công sang database mới.
    Khác với gRPC hay Thrift vốn tạo schema một cách tĩnh, Avro khiến quá trình di trú dữ liệu trở nên dễ dàng hơn.
