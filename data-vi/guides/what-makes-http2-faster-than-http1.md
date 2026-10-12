---
title: 'Điều gì khiến HTTP2 nhanh hơn HTTP1?'
description: 'Khám phá những tính năng then chốt khiến HTTP2 nhanh hơn HTTP1.'
image: 'https://assets.bytebytego.com/diagrams/0421-why-http2-is-faster-than-http1.png'
createdAt: '2024-02-02'
draft: false
categories:
  - api-web-development
tags:
  - HTTP2
  - Performance
---

![](https://assets.bytebytego.com/diagrams/0421-why-http2-is-faster-than-http1.png)

Các tính năng then chốt của HTTP2 đóng vai trò lớn trong việc này. Hãy cùng xem:

*   **Binary Framing Layer**
    HTTP2 mã hoá message thành định dạng nhị phân.
    Điều này cho phép chia message thành những đơn vị nhỏ hơn gọi là frame, rồi được gửi qua kết nối TCP, giúp xử lý hiệu quả hơn.
*   **Multiplexing**
    Binary Framing cho phép multiplexing toàn bộ request và response.
    Client và server có thể xen kẽ các frame trong quá trình truyền và ghép lại ở đầu bên kia.
*   **Ưu tiên stream (Stream Prioritization)**
    Với stream prioritization, lập trình viên có thể tuỳ chỉnh trọng số tương đối của request hoặc stream để server gửi nhiều frame hơn cho những request có độ ưu tiên cao.
*   **Server Push**
    Vì HTTP2 cho phép nhiều response đồng thời cho một request của client, server có thể gửi thêm tài nguyên kèm theo trang được yêu cầu tới client.
*   **Nén header HPACK**
    HTTP2 dùng một thuật toán nén đặc biệt tên HPACK để làm header nhỏ hơn cho nhiều request, qua đó tiết kiệm băng thông.

Tất nhiên, dù có những tính năng này, HTTP2 vẫn có thể chậm tuỳ theo tình huống kỹ thuật cụ thể. Vì vậy, lập trình viên cần kiểm thử và tối ưu để tận dụng tối đa lợi ích của HTTP2.
