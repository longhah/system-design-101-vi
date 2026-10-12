---
title: 'Top 8 chiến lược loại bỏ cache'
description: 'Khám phá 8 chiến lược loại bỏ cache chính để tối ưu hiệu năng.'
image: "https://assets.bytebytego.com/diagrams/0059-top-8-cache-eviction-strategies.png"
createdAt: "2024-02-28"
draft: false
categories:
  - caching-performance
tags:
  - "Caching"
  - "Algorithms"
---

![](https://assets.bytebytego.com/diagrams/0059-top-8-cache-eviction-strategies.png)

## LRU (Least Recently Used)

Chiến lược loại bỏ LRU xoá những mục ít được truy cập gần đây nhất trước tiên. Cách tiếp cận này dựa trên nguyên lý rằng những mục vừa được truy cập có khả năng được truy cập lại trong tương lai gần cao hơn.

## MRU (Most Recently Used)

Ngược lại với LRU, thuật toán MRU xoá những mục được dùng gần đây nhất trước tiên. Chiến lược này có thể hữu ích trong các tình huống mà những mục vừa được truy cập ít có khả năng được truy cập lại sớm.

## SLRU (Segmented LRU)

SLRU chia cache thành hai phân đoạn: phân đoạn thử thách (probationary) và phân đoạn được bảo vệ (protected). Các mục mới ban đầu được đưa vào phân đoạn thử thách. Nếu một mục trong phân đoạn thử thách được truy cập lại, nó sẽ được thăng lên phân đoạn được bảo vệ.

## LFU (Least Frequently Used)

Thuật toán LFU loại bỏ những mục có tần suất truy cập thấp nhất.

## FIFO (First In First Out)

FIFO là một trong những chiến lược cache đơn giản nhất, trong đó cache hoạt động như một queue, loại bỏ những mục cũ nhất trước tiên, bất kể pattern truy cập hay tần suất của chúng.

## TTL (Time-to-Live)

Dù không hẳn là một thuật toán loại bỏ, TTL là một chiến lược trong đó mỗi mục cache được gán một vòng đời cụ thể.

## Cache hai tầng (Two-Tiered Caching)

Trong chiến lược cache hai tầng, chúng ta dùng in-memory cache cho tầng thứ nhất và distributed cache cho tầng thứ hai.

## RR (Random Replacement)

Thuật toán Random Replacement chọn ngẫu nhiên một mục cache và loại bỏ nó để nhường chỗ cho mục mới. Cách này cũng dễ triển khai và không cần theo dõi pattern truy cập hay tần suất.
