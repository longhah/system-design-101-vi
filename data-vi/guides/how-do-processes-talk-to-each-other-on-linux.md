---
title: 'Giao tiếp liên tiến trình trên Linux'
description: 'Khám phá cách các tiến trình giao tiếp với nhau trong hệ thống Linux.'
image: "https://assets.bytebytego.com/diagrams/0234-inter-process-communication.png"
createdAt: "2024-02-20"
draft: false
categories:
  - software-architecture
tags:
  - "Linux"
  - "IPC"
---

![](https://assets.bytebytego.com/diagrams/0234-inter-process-communication.png)

Sơ đồ trên cho thấy 5 cách giao tiếp liên tiến trình (Inter-Process Communication).

## Pipe

Pipe là luồng byte một chiều nối đầu ra chuẩn của một tiến trình với đầu vào chuẩn của tiến trình khác.

## Message Queue

Message queue cho phép một hoặc nhiều tiến trình ghi tin nhắn, sẽ được một hoặc nhiều tiến trình đọc.

## Signal

Signal là một trong những phương thức giao tiếp liên tiến trình lâu đời nhất của hệ thống Unix. Signal có thể được tạo ra bởi ngắt bàn phím hoặc điều kiện lỗi như tiến trình cố truy cập vị trí không tồn tại trong bộ nhớ ảo. Có một tập signal được định nghĩa mà kernel có thể tạo ra hoặc do các tiến trình khác trong hệ thống tạo ra. Ví dụ, Ctrl+C gửi signal SIGINT đến tiến trình A.

## Semaphore

Semaphore là một vị trí trong bộ nhớ mà giá trị của nó có thể được nhiều tiến trình kiểm tra và đặt. Tuỳ kết quả của thao tác test-and-set, một tiến trình có thể phải ngủ cho đến khi giá trị semaphore được tiến trình khác thay đổi.

## Shared Memory

Shared memory cho phép một hoặc nhiều tiến trình giao tiếp qua vùng bộ nhớ xuất hiện trong không gian địa chỉ ảo của tất cả. Khi các tiến trình không còn muốn chia sẻ bộ nhớ ảo, chúng tách (detach) khỏi nó.
