---
title: 'Mẫu Read Replica'
description: 'Khám phá mẫu read replica cho thiết kế và tối ưu database.'
image: "https://assets.bytebytego.com/diagrams/0312-read-replica-pattern.png"
createdAt: "2024-01-28"
draft: false
categories:
  - database-and-storage
tags:
  - "Database Replication"
  - "Read Scalability"
---

![](https://assets.bytebytego.com/diagrams/0312-read-replica-pattern.png)

Trong bài này, chúng ta nói về một mẫu thiết kế database đơn giản nhưng được dùng phổ biến: **mẫu Read replica**.

Trong thiết lập này, mọi lệnh thay đổi dữ liệu như insert, delete hay update đều được gửi đến primary DB và các thao tác đọc được gửi đến read replica.

Sơ đồ trên minh hoạ thiết lập này:

1.  Khi Alice đặt hàng trên amazon.com, request được gửi đến Order Service.
2.  Order Service tạo một bản ghi về đơn hàng trong primary DB (write). Dữ liệu được replicate đến hai replica.
3.  Alice xem chi tiết đơn hàng. Dữ liệu được phục vụ từ replica (read).
4.  Alice xem lịch sử đơn hàng gần đây. Dữ liệu được phục vụ từ replica (read).

Có một vấn đề lớn trong thiết lập này: **độ trễ replication**.

Trong một số tình huống (độ trễ mạng, server quá tải, v.v.), dữ liệu ở replica có thể chậm vài giây hoặc thậm chí vài phút. Trong trường hợp đó, nếu Alice kiểm tra trạng thái đơn hàng ngay sau khi đặt (truy vấn được phục vụ bởi replica), cô ấy có thể không thấy đơn hàng. Điều này khiến Alice bối rối. Trong trường hợp này, chúng ta cần tính nhất quán "read-after-write".

## Một số giải pháp khả thi để giảm thiểu vấn đề này:

*   Các thao tác đọc nhạy cảm với độ trễ được gửi đến primary database.

*   Các thao tác đọc diễn ra ngay sau thao tác ghi được định tuyến đến primary database.

*   Relational DB thường cung cấp cách kiểm tra xem replica đã bắt kịp primary chưa. Nếu dữ liệu đã cập nhật, truy vấn replica. Ngược lại, làm thất bại request đọc hoặc đọc từ primary.
