---
title: 'Concurrency và Parallelism'
description: 'Hiểu sự khác biệt giữa concurrency và parallelism trong thiết kế hệ thống.'
image: "https://assets.bytebytego.com/diagrams/0150-concurrency-is-not-parallelism.png"
createdAt: "2024-03-11"
draft: false
categories:
  - software-development
tags:
  - "Concurrency"
  - "Parallelism"
---

![](https://assets.bytebytego.com/diagrams/0150-concurrency-is-not-parallelism.png)

Trong thiết kế hệ thống, điều quan trọng là hiểu sự khác biệt giữa concurrency (đồng thời) và parallelism (song song).

Như Rob Pike (một trong những người tạo ra GoLang) nói: "Concurrency là **xử lý** nhiều thứ cùng lúc. Parallelism là **làm** nhiều thứ cùng lúc." Sự phân biệt này nhấn mạnh concurrency thiên về **thiết kế** của chương trình, còn parallelism thiên về **thực thi**.

Concurrency là xử lý nhiều việc cùng lúc. Nó liên quan đến việc cấu trúc chương trình để xử lý nhiều tác vụ đồng thời, trong đó các tác vụ có thể bắt đầu, chạy và hoàn thành trong các khoảng thời gian chồng lấn, nhưng không nhất thiết cùng một thời điểm.

Concurrency là sự kết hợp các tiến trình thực thi độc lập và mô tả khả năng của chương trình trong việc quản lý nhiều tác vụ bằng cách tiến triển từng tác vụ mà không nhất thiết hoàn thành tác vụ này trước khi bắt đầu tác vụ khác.

Parallelism, mặt khác, là việc thực thi đồng thời nhiều phép tính. Đó là kỹ thuật chạy hai hoặc nhiều tác vụ hay phép tính cùng lúc, tận dụng nhiều bộ xử lý hoặc nhiều nhân trong một máy tính để thực hiện nhiều thao tác đồng thời. Parallelism cần phần cứng có nhiều đơn vị xử lý, và mục tiêu chính của nó là tăng throughput và tốc độ tính toán của hệ thống.

Trong thực tế, concurrency giúp chương trình luôn phản hồi với đầu vào, thực hiện tác vụ nền và xử lý nhiều thao tác một cách có vẻ đồng thời, ngay cả trên bộ xử lý một nhân. Nó đặc biệt hữu ích với các thao tác I/O-bound và độ trễ cao, nơi chương trình phải chờ sự kiện bên ngoài như tệp, mạng hoặc tương tác người dùng.

Parallelism, với khả năng thực hiện nhiều thao tác cùng lúc, đóng vai trò quan trọng trong các tác vụ CPU-bound, nơi tốc độ tính toán và throughput là điểm nghẽn. Các ứng dụng cần tính toán toán học nặng, phân tích dữ liệu, xử lý ảnh và xử lý thời gian thực có thể hưởng lợi đáng kể từ thực thi song song.
