---
title: 'Erasure Coding'
description: 'Khám phá erasure coding: tăng độ bền dữ liệu trong object storage.'
image: "https://assets.bytebytego.com/diagrams/0187-erasure-coding.png"
createdAt: "2024-02-09"
draft: false
categories:
  - database-and-storage
tags:
  - "Data Storage"
  - "Data Redundancy"
---

![](https://assets.bytebytego.com/diagrams/0187-erasure-coding.png)

Một kỹ thuật rất hay thường dùng trong object storage như S3 để cải thiện độ bền (durability) gọi là **Erasure Coding**. Hãy xem nó hoạt động thế nào.

Erasure coding xử lý độ bền dữ liệu khác với replication. Nó chia dữ liệu thành các mảnh nhỏ hơn (đặt trên các máy chủ khác nhau) và tạo parity để dự phòng. Khi xảy ra lỗi, ta dùng các mảnh dữ liệu và parity để khôi phục dữ liệu. Xem ví dụ cụ thể (erasure coding 4 + 2) như Hình 1.

*   Dữ liệu được chia thành bốn chunk dữ liệu cùng kích thước d1, d2, d3 và d4.

*   Công thức toán học được dùng để tính các parity p1 và p2. Để lấy ví dụ đơn giản hoá, p1 = d1 + 2\*d2 - d3 + 4\*d4 và p2 = -d1 + 5\*d2 + d3 - 3\*d4.

*   Dữ liệu d3 và d4 bị mất do node sập.

*   Công thức toán học được dùng để khôi phục dữ liệu bị mất d3 và d4, dùng các giá trị đã biết của d1, d2, p1 và p2.

Erasure coding cần thêm bao nhiêu dung lượng? Cứ hai chunk dữ liệu cần một khối parity, nên chi phí lưu trữ thêm là 50% (Hình 2). Trong khi với replication 3 bản, chi phí lưu trữ thêm là 200% (Hình 2).

Erasure coding có tăng độ bền dữ liệu không? Giả sử một node có tỷ lệ lỗi hằng năm 0,81%. Theo tính toán của Backblaze, erasure coding đạt độ bền 11 số 9, còn replication 3 bản đạt độ bền 6 số 9.
