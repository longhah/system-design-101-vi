---
title: 'Cheat sheet System Design'
description: 'Cheat sheet system design với các giải pháp phổ biến cho kiến trúc sư hệ thống.'
image: "https://assets.bytebytego.com/diagrams/0351-system-design-cheat-sheet.png"
createdAt: "2024-01-28"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "System Design"
  - "Scalability"
---

![](https://assets.bytebytego.com/diagrams/0351-system-design-cheat-sheet.png)

Chúng ta thường được yêu cầu thiết kế cho tính sẵn sàng cao, khả năng mở rộng cao và throughput cao. Chúng thực sự có nghĩa là gì?

Sơ đồ dưới đây là một cheat sheet system design với các giải pháp phổ biến.

## Tính sẵn sàng cao (High Availability)

Điều này nghĩa là chúng ta cần đảm bảo mức uptime cao đã được thoả thuận. Chúng ta thường mô tả mục tiêu thiết kế là "3 số 9" hoặc "4 số 9". "4 số 9", tức 99.99% uptime, nghĩa là service chỉ được phép down 8.64 giây mỗi ngày.

Để đạt tính sẵn sàng cao, chúng ta cần thiết kế dự phòng (redundancy) trong hệ thống. Có nhiều cách để làm điều này:

*   Hot-hot: hai instance nhận cùng một input và gửi output đến service hạ nguồn. Nếu một bên gặp sự cố, bên kia có thể tiếp quản ngay lập tức. Vì cả hai bên đều gửi output đến hạ nguồn, hệ thống hạ nguồn cần khử trùng lặp (dedupe).
*   Hot-warm: hai instance nhận cùng một input và chỉ bên hot gửi output đến service hạ nguồn. Nếu bên hot gặp sự cố, bên warm tiếp quản và bắt đầu gửi output đến service hạ nguồn.
*   Single-leader cluster: một instance leader nhận dữ liệu từ hệ thống thượng nguồn và replicate đến các replica khác.
*   Leaderless cluster: loại cluster này không có leader. Mọi thao tác ghi đều được replicate đến các instance khác. Miễn là số instance ghi cộng số instance đọc lớn hơn tổng số instance, chúng ta sẽ nhận được dữ liệu hợp lệ.

## Throughput cao

Điều này nghĩa là service cần xử lý số lượng lớn request trong một khoảng thời gian. Các chỉ số thường dùng là QPS (query per second) hoặc TPS (transaction per second).

Để đạt throughput cao, chúng ta thường thêm cache vào kiến trúc để request có thể trả về mà không cần chạm đến các thiết bị I/O chậm như database hay ổ đĩa. Chúng ta cũng có thể tăng số lượng thread cho các tác vụ tính toán nặng. Tuy nhiên, thêm quá nhiều thread có thể làm giảm hiệu năng. Sau đó chúng ta cần xác định các điểm nghẽn trong hệ thống và tăng throughput của nó. Dùng xử lý bất đồng bộ thường có thể cô lập hiệu quả các thành phần nặng.

## Khả năng mở rộng cao

Điều này nghĩa là hệ thống có thể nhanh chóng và dễ dàng mở rộng để đáp ứng khối lượng lớn hơn (mở rộng ngang) hoặc nhiều chức năng hơn (mở rộng dọc). Thông thường chúng ta theo dõi thời gian phản hồi để quyết định có cần mở rộng hệ thống hay không.
