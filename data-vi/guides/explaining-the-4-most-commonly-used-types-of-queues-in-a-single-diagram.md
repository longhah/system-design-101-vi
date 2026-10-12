---
title: 'Giải thích 4 loại hàng đợi (Queue) phổ biến nhất'
description: 'Tìm hiểu 4 loại hàng đợi phổ biến nhất trong một sơ đồ'
image: "https://assets.bytebytego.com/diagrams/0366-types-of-queues.png"
createdAt: "2024-02-06"
draft: false
categories:
  - database-and-storage
tags:
  - "Data Structures"
  - "Queues"
---

![](https://assets.bytebytego.com/diagrams/0366-types-of-queues.png)

Queue (hàng đợi) là cấu trúc dữ liệu phổ biến, được dùng rộng rãi trong hệ thống. Sơ đồ trên cho thấy 4 loại hàng đợi ta thường dùng.

## Hàng đợi FIFO đơn giản

Hàng đợi đơn giản theo FIFO (First In First Out - vào trước ra trước). Phần tử mới được chèn vào cuối hàng, và phần tử được lấy ra từ đầu hàng.

Nếu muốn gửi email thông báo cho người dùng mỗi khi nhận được phản hồi thanh toán, ta có thể dùng hàng đợi FIFO. Email sẽ được gửi theo cùng thứ tự với các phản hồi thanh toán.

## Hàng đợi vòng (Circular Queue)

Hàng đợi vòng còn gọi là circular buffer hoặc ring buffer. Phần tử cuối được nối với phần tử đầu. Việc chèn diễn ra ở đầu hàng và xoá ở cuối hàng.

Một cách triển khai nổi tiếng là ring buffer độ trễ thấp của LMAX. Các thành phần giao dịch giao tiếp với nhau qua ring buffer. Nó được triển khai trong bộ nhớ và cực nhanh.

## Hàng đợi ưu tiên (Priority Queue)

Các phần tử trong hàng đợi ưu tiên có mức ưu tiên được định sẵn. Ta lấy phần tử có mức ưu tiên cao nhất (hoặc thấp nhất) ra khỏi hàng. Bên dưới, nó được cài đặt bằng max heap hoặc min heap, trong đó phần tử có mức ưu tiên lớn nhất hoặc thấp nhất nằm ở gốc heap.

Một trường hợp dùng điển hình là đưa bệnh nhân có mức độ nghiêm trọng cao nhất vào phòng cấp cứu còn những người khác vào phòng thường.

## Deque

Deque còn gọi là hàng đợi hai đầu (double-ended queue). Việc chèn và xoá có thể diễn ra ở cả đầu và cuối. Deque hỗ trợ cả FIFO và LIFO (Last In First Out - vào sau ra trước), nên ta có thể dùng nó để cài đặt cấu trúc dữ liệu stack.
