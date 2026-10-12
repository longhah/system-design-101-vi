---
title: 'Trình tạo ID duy nhất'
description: 'Khám phá cách tạo ID duy nhất cho hệ thống backend dễ mở rộng.'
image: "https://assets.bytebytego.com/diagrams/0105-id-generator.png"
createdAt: "2024-02-16"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "ID Generation"
  - "System Design"
---

![](https://assets.bytebytego.com/diagrams/0105-id-generator.png)

ID rất quan trọng với backend. Bạn có biết cách tạo ID duy nhất trên toàn cầu không?

Trong bài viết này, chúng ta cùng khám phá các yêu cầu phổ biến đối với ID được dùng trong mạng xã hội như Facebook, Twitter và LinkedIn.

## Yêu cầu:

*   Duy nhất trên toàn cầu

*   Sắp xếp tương đối theo thời gian

*   Chỉ là giá trị số

*   64 bit

*   Khả năng mở rộng cao, độ trễ thấp

Chi tiết triển khai của các thuật toán có thể tìm thấy trên mạng nên chúng ta sẽ không đi sâu ở đây.
