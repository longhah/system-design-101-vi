---
title: 'Vì sao Meta, Google và Amazon ngừng dùng giây nhuận'
description: 'Khám phá vì sao các ông lớn công nghệ từ bỏ giây nhuận.'
image: "https://assets.bytebytego.com/diagrams/0363-do-you-know-why-meta-google-and-amazon-all-stop-using-leap-seconds.jpeg"
createdAt: "2024-02-04"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Time Synchronization"
  - "Leap Seconds"
---

![Leap Seconds](https://assets.bytebytego.com/diagrams/0363-do-you-know-why-meta-google-and-amazon-all-stop-using-leap-seconds.jpeg)

Cứ vài năm lại có hiện tượng đặc biệt: giây sau "23:59:59" không phải "00:00:00" mà là "23:59:60". Đó gọi là giây nhuận (leap second), có thể dễ dàng gây lỗi xử lý thời gian nếu không được xử lý cẩn thận.

Có phải lúc nào ta cũng cần xử lý giây nhuận? Điều đó phụ thuộc vào cách biểu diễn thời gian được dùng. Các cách biểu diễn thời gian thường gặp gồm UTC, GMT, TAI, Unix Timestamp, Epoch time, TrueTime và GPS time.
