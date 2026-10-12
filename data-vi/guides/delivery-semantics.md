---
title: 'Delivery Semantics'
description: 'Hiểu ngữ nghĩa phân phối at-most once, at-least once và exactly once.'
image: "https://assets.bytebytego.com/diagrams/0165-delivery-semantics.png"
createdAt: "2024-02-10"
draft: false
categories:
  - database-and-storage
tags:
  - "Message Queues"
  - "Delivery Semantics"
---

![](https://assets.bytebytego.com/diagrams/0165-delivery-semantics.png)

Trong kiến trúc hiện đại, hệ thống được tách thành các khối xây dựng nhỏ, độc lập với giao diện được định nghĩa rõ giữa chúng. Message queue cung cấp giao tiếp và điều phối cho các khối đó. Hôm nay hãy bàn về các ngữ nghĩa phân phối khác nhau: at-most once, at-least once và exactly once.

## At-most once

Đúng như tên gọi, at-most once nghĩa là một tin nhắn được phân phối không quá một lần. Tin nhắn có thể bị mất nhưng không được gửi lại. Đây là cách phân phối at-most once hoạt động ở mức tổng quan.

### Trường hợp dùng:

*   Phù hợp cho các trường hợp như giám sát metric, nơi chấp nhận mất một lượng nhỏ dữ liệu.

## At-least once

Với ngữ nghĩa phân phối này, chấp nhận việc một tin nhắn được phân phối nhiều hơn một lần, nhưng không tin nhắn nào được phép mất.

### Trường hợp dùng:

*   Với at-least once, tin nhắn không bị mất nhưng cùng một tin nhắn có thể được phân phối nhiều lần. Dù không lý tưởng với góc nhìn người dùng, ngữ nghĩa at-least once thường đủ tốt cho các trường hợp mà trùng lặp dữ liệu không phải vấn đề lớn hoặc có thể khử trùng ở phía consumer.
*   Ví dụ, với khoá duy nhất trong mỗi tin nhắn, một tin nhắn có thể bị từ chối khi ghi dữ liệu trùng vào cơ sở dữ liệu.

## Exactly once

Exactly once là ngữ nghĩa phân phối khó triển khai nhất. Nó thân thiện với người dùng nhưng tốn kém cho hiệu năng và độ phức tạp của hệ thống.

### Trường hợp dùng:

*   Các trường hợp liên quan tài chính (thanh toán, giao dịch, kế toán, v.v.). Exactly once đặc biệt quan trọng khi không chấp nhận trùng lặp và dịch vụ hạ nguồn hoặc bên thứ ba không hỗ trợ idempotency.
