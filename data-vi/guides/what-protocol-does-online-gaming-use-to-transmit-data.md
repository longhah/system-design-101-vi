---
title: 'TCP vs UDP cho game online'
description: 'Khám phá giao thức TCP và UDP trong game online để truyền dữ liệu.'
image: "https://assets.bytebytego.com/diagrams/0315-reliable-udp.png"
createdAt: "2024-03-10"
draft: false
categories:
  - computer-fundamentals
tags:
  - Networking
  - Protocols
---

![](https://assets.bytebytego.com/diagrams/0315-reliable-udp.png)

Một cách làm phổ biến là dùng RUDP (Reliable UDP). Nó thêm cơ chế **đáng tin cậy** lên trên UDP để có **độ trễ thấp hơn nhiều** so với TCP và vẫn đảm bảo tính chính xác.

Sơ đồ dưới đây cho thấy việc truyền dữ liệu đáng tin cậy được triển khai thế nào trong game online để đạt được trạng thái đồng bộ sau cùng.

Giả sử có một trận đấu lớn trong game bắn súng mô phỏng. Nhân vật A, B và C khai hoả lần lượt. Game server truyền trạng thái từ server tới game client như thế nào?

*   **Bước 1 và 2** - Nhân vật A khai hoả. Packet (packet 0) được gửi tới client. Client xác nhận với server.

*   **Bước 3** - Nhân vật B khai hoả. Packet bị mất trong quá trình truyền.

*   **Bước 4 và 5** - Nhân vật C khai hoả. Packet (packet 2) được gửi tới client. Vì packet được gửi thành công cuối cùng là packet 0, client biết packet 1 đã mất, nên packet 2 được **đệm (buffer)** ở phía client. Client xác nhận với server rằng đã nhận packet 2.

*   **Bước 6 và 7** - Server không nhận được ack cho packet 1 trong một lúc, nên gửi lại packet 1. Khi client nhận packet 1, mọi packet sau đó trở nên có hiệu lực, nên packet 1 và 2 trở thành "**đã gửi thành công**". Client sau đó xác nhận với server rằng đã nhận packet 1. Lúc này không còn packet nào bị đệm.
