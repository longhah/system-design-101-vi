---
title: 'Dữ liệu được truyền giữa các ứng dụng như thế nào'
description: 'Khám phá chi tiết cách dữ liệu di chuyển giữa các ứng dụng.'
image: "https://assets.bytebytego.com/diagrams/0159-data-transfer-between-apps.png"
createdAt: "2024-02-24"
draft: false
categories:
  - software-development
tags:
  - networking
  - data-transfer
---

![](https://assets.bytebytego.com/diagrams/0159-data-transfer-between-apps.png)

Sơ đồ dưới đây cho thấy cách một server gửi dữ liệu đến một server khác.

Giả sử một ứng dụng chat chạy trong user space gửi đi một tin nhắn. Tin nhắn được gửi đến send buffer trong kernel space. Dữ liệu sau đó đi qua network stack và được bọc thêm TCP header, IP header và MAC header. Dữ liệu cũng đi qua qdisc (Queueing Disciplines) để điều khiển luồng. Sau đó dữ liệu được gửi đến NIC (Network Interface Card) qua một ring buffer.

Dữ liệu được gửi lên internet qua NIC. Sau nhiều chặng qua router và switch, dữ liệu đến NIC của server nhận.

NIC của server nhận đặt dữ liệu vào ring buffer và gửi một hard interrupt đến CPU. CPU gửi một soft interrupt để ksoftirqd nhận dữ liệu từ ring buffer. Sau đó dữ liệu được bóc tách qua tầng data link, tầng network và tầng transport. Cuối cùng, dữ liệu (tin nhắn chat) được sao chép vào user space và đến ứng dụng chat ở phía nhận.
