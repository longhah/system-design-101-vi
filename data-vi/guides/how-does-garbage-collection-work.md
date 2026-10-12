---
title: 'Garbage Collection hoạt động thế nào?'
description: 'Khám phá cách garbage collection tự động thu hồi bộ nhớ không dùng nữa.'
image: "https://assets.bytebytego.com/diagrams/0200-garbage-collection-101.png"
createdAt: "2024-02-17"
draft: false
categories:
  - software-development
tags:
  - "garbage collection"
  - "memory management"
---

Garbage collection là tính năng quản lý bộ nhớ tự động trong các ngôn ngữ lập trình, dùng để thu hồi bộ nhớ mà chương trình không còn dùng nữa.

![No alternative text description for this image](https://assets.bytebytego.com/diagrams/0200-garbage-collection-101.png)

## Java

Java cung cấp nhiều garbage collector, mỗi loại phù hợp với một số tình huống:

*   Serial Garbage Collector: Phù hợp nhất cho môi trường đơn luồng hoặc ứng dụng nhỏ.

*   Parallel Garbage Collector: Còn gọi là "Throughput Collector".

*   CMS (Concurrent Mark-Sweep) Garbage Collector: Collector độ trễ thấp, hướng đến giảm thiểu thời gian tạm dừng.

*   G1 (Garbage-First) Garbage Collector: Hướng đến cân bằng giữa throughput và độ trễ.

*   Z Garbage Collector (ZGC): Garbage collector độ trễ thấp, thiết kế cho ứng dụng cần heap lớn và thời gian tạm dừng tối thiểu.

## Python

Garbage collection của Python dựa trên đếm tham chiếu và một garbage collector xử lý vòng lặp:

*   Reference Counting: Mỗi đối tượng có một bộ đếm tham chiếu; khi về 0, bộ nhớ được giải phóng.

*   Cyclic Garbage Collector: Xử lý các tham chiếu vòng mà đếm tham chiếu không giải quyết được.

## GoLang

Concurrent Mark-and-Sweep Garbage Collector: Garbage collector của Go hoạt động đồng thời với ứng dụng, giảm thiểu các lần tạm dừng stop-the-world.
