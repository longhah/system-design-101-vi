---
title: 'Top các pattern eventual consistency bạn nhất định phải biết'
description: 'Khám phá các pattern eventual consistency cho thiết kế cơ sở dữ liệu phân tán.'
image: "https://assets.bytebytego.com/diagrams/0100-eventual-consistency-patterns-you-must-know.png"
createdAt: "2024-02-15"
draft: false
categories:
  - database-and-storage
tags:
  - "Consistency"
  - "Databases"
---

![](https://assets.bytebytego.com/diagrams/0100-eventual-consistency-patterns-you-must-know.png)

Eventual consistency là một mô hình nhất quán dữ liệu đảm bảo rằng các cập nhật lên cơ sở dữ liệu phân tán cuối cùng sẽ được phản ánh trên tất cả các node. Các kỹ thuật như async replication giúp đạt được eventual consistency.

Tuy nhiên, eventual consistency cũng có thể dẫn đến dữ liệu không nhất quán. Dưới đây là 4 pattern có thể giúp bạn thiết kế ứng dụng.

## Eventual Consistency dựa trên sự kiện

Các service phát ra sự kiện và những service khác lắng nghe các sự kiện này để cập nhật instance cơ sở dữ liệu của mình. Cách này giúp các service liên kết lỏng lẻo nhưng lại làm chậm tính nhất quán dữ liệu.

## Eventual Consistency đồng bộ nền

Trong pattern này, một job chạy nền giúp dữ liệu giữa các cơ sở dữ liệu trở nên nhất quán. Nó dẫn đến eventual consistency chậm hơn vì job nền chạy theo lịch trình cụ thể.

## Eventual Consistency dựa trên Saga

Saga là một chuỗi các giao dịch cục bộ (local transaction), trong đó mỗi giao dịch cập nhật dữ liệu trong một service duy nhất. Nó được dùng để quản lý các giao dịch chạy dài và đạt được eventual consistency.

## Eventual Consistency dựa trên CQRS

Tách riêng thao tác đọc và ghi vào các cơ sở dữ liệu khác nhau, vốn cuối cùng sẽ nhất quán với nhau. Model đọc và model ghi có thể được tối ưu cho từng yêu cầu cụ thể.
