---
title: 'IBM MQ -> RabbitMQ -> Kafka -> Pulsar: Tiến hoá của Message Queue'
description: 'Khám phá quá trình tiến hoá kiến trúc message queue: từ IBM MQ đến Pulsar.'
image: "https://assets.bytebytego.com/diagrams/0271-message-queue-evolve.png"
createdAt: "2024-03-05"
draft: false
categories:
  - "database-and-storage"
tags:
  - "Message Queues"
  - "System Design"
---

![Message Queue Evolution](https://assets.bytebytego.com/diagrams/0271-message-queue-evolve.png)

*   IBM MQ

IBM MQ ra mắt năm 1993. Ban đầu nó có tên MQSeries và được đổi tên thành WebSphere MQ năm 2002. Năm 2014 nó được đổi tên thành IBM MQ. IBM MQ là sản phẩm rất thành công, được dùng rộng rãi trong lĩnh vực tài chính. Doanh thu của nó vẫn đạt 1 tỷ USD năm 2020.

*   RabbitMQ

Kiến trúc RabbitMQ khác với IBM MQ và gần với các khái niệm của Kafka hơn. Producer publish một tin nhắn đến một exchange với kiểu exchange chỉ định. Có thể là direct, topic hoặc fanout. Exchange sau đó định tuyến tin nhắn vào các queue dựa trên thuộc tính tin nhắn và kiểu exchange. Consumer lấy tin nhắn tương ứng.

*   Kafka

Đầu năm 2011, LinkedIn mở mã nguồn Kafka, một nền tảng event streaming phân tán. Nó được đặt theo tên Franz Kafka. Đúng như tên gọi, Kafka được tối ưu cho việc ghi. Nó cung cấp nền tảng thông lượng cao, độ trễ thấp để xử lý luồng dữ liệu thời gian thực. Nó cung cấp event log thống nhất để hỗ trợ event streaming và được dùng rộng rãi ở các công ty internet.

Kafka định nghĩa producer, broker, topic, partition và consumer. Sự đơn giản và khả năng chịu lỗi của nó cho phép thay thế các sản phẩm trước đó như message queue dựa trên AMQP.

*   Pulsar

Pulsar, ban đầu do Yahoo phát triển, là nền tảng nhắn tin và streaming tất cả trong một. So với Kafka, Pulsar tích hợp nhiều tính năng hữu ích từ các sản phẩm khác và hỗ trợ nhiều khả năng đa dạng. Ngoài ra, kiến trúc Pulsar hướng cloud-native hơn, hỗ trợ tốt hơn việc mở rộng cluster và di chuyển partition, v.v.

Kiến trúc Pulsar có hai tầng: tầng phục vụ (serving layer) và tầng lưu trữ bền vững (persistent layer). Pulsar hỗ trợ native tiered storage, nơi ta có thể tận dụng object storage rẻ hơn như AWS S3 để lưu tin nhắn lâu dài hơn.
