---
title: 'Kafka 101 tối thượng mà bạn không thể bỏ qua'
description: 'Học những kiến thức nền tảng của Kafka qua 8 bước đơn giản.'
image: "https://assets.bytebytego.com/diagrams/0246-kafka-101-8-steps-to-learn-the-fundamentals-of-kafka.png"
createdAt: "2024-02-02"
draft: false
categories:
  - database-and-storage
tags:
  - "Kafka"
  - "Distributed Systems"
---

![](https://assets.bytebytego.com/diagrams/0246-kafka-101-8-steps-to-learn-the-fundamentals-of-kafka.png)

Kafka cực kỳ phổ biến nhưng có thể gây choáng ngợp lúc ban đầu.

Dưới đây là 8 bước đơn giản có thể giúp bạn hiểu những kiến thức nền tảng của Kafka.

## Kafka là gì?

Kafka là một event store phân tán và một streaming platform. Nó khởi đầu là một dự án nội bộ tại LinkedIn và hiện vận hành một số data pipeline lớn nhất thế giới ở các tổ chức như Netflix, Uber, v.v.

## Message trong Kafka

Message là đơn vị dữ liệu cơ bản trong Kafka. Nó giống như một bản ghi trong bảng, gồm header, key và value.

## Topic và Partition trong Kafka

Mọi message đều đi đến một Topic cụ thể. Hãy nghĩ về topic như một thư mục trên máy tính của bạn. Topic cũng có nhiều partition.

## Lợi ích của Kafka

Kafka có thể xử lý nhiều producer và consumer, đồng thời cung cấp khả năng lưu dữ liệu trên ổ đĩa và khả năng mở rộng cao.

## Kafka Producer

Producer trong Kafka tạo các message mới, gom chúng thành batch và gửi đến một Kafka topic. Chúng cũng đảm nhiệm việc cân bằng message giữa các partition khác nhau.

## Kafka Consumer

Kafka consumer làm việc cùng nhau như một consumer group để đọc message từ broker.

## Kafka Cluster

Một Kafka cluster gồm nhiều broker, trong đó mỗi partition được replicate qua nhiều broker để đảm bảo tính sẵn sàng cao và dự phòng.

## Use case của Kafka

Kafka có thể được dùng cho phân tích log, streaming dữ liệu, change data capture và giám sát hệ thống.
