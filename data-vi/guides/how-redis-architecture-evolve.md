---
title: 'Kiến trúc Redis đã tiến hoá như thế nào'
description: 'Khám phá sự tiến hoá kiến trúc của Redis, từ standalone đến cluster.'
image: "https://assets.bytebytego.com/diagrams/0223-how-redis-architecture-evolve.png"
createdAt: "2024-03-04"
draft: false
categories:
  - caching-performance
tags:
  - Redis
  - Architecture
---

![Redis Architecture Evolution](https://assets.bytebytego.com/diagrams/0223-how-redis-architecture-evolve.png)

Redis là một cache in-memory phổ biến. Nó đã tiến hoá đến kiến trúc ngày nay như thế nào?

## 2010 - Redis standalone

Khi Redis 1.0 được phát hành năm 2010, kiến trúc khá đơn giản. Nó thường được dùng làm cache cho ứng dụng nghiệp vụ.

Tuy nhiên, Redis lưu dữ liệu trong bộ nhớ. Khi ta khởi động lại Redis, ta sẽ mất toàn bộ dữ liệu và lưu lượng sẽ đổ thẳng vào database.

## 2013 - Bền vững dữ liệu

Khi Redis 2.8 được phát hành năm 2013, nó giải quyết các hạn chế trước đó. Redis giới thiệu snapshot in-memory RDB để lưu dữ liệu bền vững. Nó cũng hỗ trợ AOF (Append-Only-File), nơi mỗi lệnh ghi được ghi vào một file AOF.

## 2013 - Replication

Redis 2.8 cũng thêm replication để tăng tính sẵn sàng. Instance primary xử lý các request đọc và ghi thời gian thực, còn replica đồng bộ dữ liệu của primary.

## 2013 - Sentinel

Redis 2.8 giới thiệu Sentinel để giám sát các instance Redis theo thời gian thực. Đây là hệ thống được thiết kế để hỗ trợ quản lý các instance Redis. Nó thực hiện bốn nhiệm vụ sau: giám sát, thông báo, tự động failover và cung cấp cấu hình.

## 2015 - Cluster

Năm 2015, Redis 3.0 được phát hành. Nó thêm Redis cluster.

Redis cluster là giải pháp database phân tán quản lý dữ liệu thông qua sharding. Dữ liệu được chia thành 16384 slot, và mỗi node chịu trách nhiệm một phần slot.

## Nhìn về phía trước

Redis phổ biến nhờ hiệu năng cao và các cấu trúc dữ liệu phong phú giúp giảm đáng kể độ phức tạp khi phát triển ứng dụng nghiệp vụ.

Năm 2017, Redis 5.0 được phát hành, thêm kiểu dữ liệu stream.

Năm 2020, Redis 6.0 được phát hành, giới thiệu I/O đa luồng trong module network. Mô hình Redis được chia thành module network và module xử lý chính. Các nhà phát triển Redis nhận thấy module network có xu hướng trở thành nút thắt cổ chai của hệ thống.
