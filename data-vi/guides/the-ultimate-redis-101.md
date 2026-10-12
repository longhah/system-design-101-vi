---
title: 'Redis 101 tối thượng'
description: 'Học những kiến thức nền tảng của Redis qua các bước đơn giản.'
image: "https://assets.bytebytego.com/diagrams/0009-steps-to-learn-the-fundamentals-of-redis-101.png"
createdAt: "2024-02-19"
draft: false
categories:
  - caching-performance
tags:
  - "Redis"
  - "Database"
---

![](https://assets.bytebytego.com/diagrams/0009-steps-to-learn-the-fundamentals-of-redis-101.png)

Redis là một trong những data store phổ biến nhất thế giới và có rất nhiều tính năng.

Dưới đây là 8 bước đơn giản có thể giúp bạn hiểu những kiến thức nền tảng của Redis.

## Redis là gì?

Redis (Remote Dictionary Server) là một multi-modal database cung cấp độ trễ dưới một mili giây. Ý tưởng cốt lõi đằng sau Redis là một cache cũng có thể hoạt động như một database đầy đủ chức năng.

## Mức độ được dùng của Redis

Các website internet có traffic cao như Airbnb, Uber, Slack và nhiều nơi khác đã áp dụng Redis vào stack công nghệ của họ.

## Redis đã thay đổi cuộc chơi database như thế nào?

Redis hỗ trợ đọc/ghi trên bộ nhớ chính trong khi vẫn hỗ trợ lưu trữ bền vững hoàn toàn. Việc đọc và ghi được phục vụ từ bộ nhớ chính nhưng dữ liệu cũng được lưu bền xuống ổ đĩa. Điều này được thực hiện bằng snapshot (RDB) và AOF.

## Cấu trúc dữ liệu của Redis

Redis lưu dữ liệu theo định dạng key-value. Nó hỗ trợ nhiều cấu trúc dữ liệu khác nhau như string, bitmap, list, set, sorted set, hash, JSON, v.v.

## Các lệnh Redis cơ bản

Một số lệnh Redis được dùng nhiều nhất là SET, GET, DELETE, INCR, HSET, v.v. Còn rất nhiều lệnh khác nữa.

## Redis Module

Redis module là các add-on mở rộng chức năng của Redis ngoài các tính năng cốt lõi. Một số module nổi bật là RediSearch, RedisJSON, RedisGraph, RedisBloom, RedisAI, RedisTimeSeries, RedisGears, RedisML, v.v.

## Redis Pub/Sub

Redis cũng hỗ trợ kiến trúc hướng sự kiện bằng mô hình giao tiếp publish-subscribe.

## Use case của Redis

Các use case hàng đầu của Redis là Distributed Caching, lưu Session, Message Queue, Rate Limiting, database tốc độ cao, v.v.
