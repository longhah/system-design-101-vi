---
title: 'Kafka có thể mất tin nhắn không?'
description: 'Khám phá các tình huống Kafka mất tin nhắn và cách phòng tránh.'
image: "https://assets.bytebytego.com/diagrams/0130-can-kafka-lose-messages.png"
createdAt: "2024-02-12"
draft: false
categories:
  - "database-and-storage"
tags:
  - "Kafka"
  - "Message Loss"
---

Xử lý lỗi là một trong những khía cạnh quan trọng nhất khi xây dựng hệ thống đáng tin cậy.

Hôm nay ta bàn về một chủ đề quan trọng: Kafka có thể mất tin nhắn không?

![](https://assets.bytebytego.com/diagrams/0130-can-kafka-lose-messages.png)

Nhiều lập trình viên tin rằng Kafka, về mặt thiết kế, đảm bảo không mất tin nhắn. Tuy nhiên, hiểu các sắc thái trong kiến trúc và cấu hình của Kafka là điều cần thiết để thực sự nắm được khi nào và bằng cách nào nó có thể mất tin nhắn, và quan trọng hơn là cách ngăn các tình huống đó.

Sơ đồ trên cho thấy một tin nhắn có thể bị mất như thế nào trong vòng đời của nó ở Kafka.

## Producer

Khi gọi producer.send() để gửi tin nhắn, nó không được gửi thẳng đến broker. Quá trình gửi có hai thread và một hàng đợi tham gia:

*   Application thread
*   Record accumulator
*   Sender thread (I/O thread)

Ta cần cấu hình 'acks' và 'retries' phù hợp cho producer để đảm bảo tin nhắn được gửi tới broker.

## Broker

Một cụm broker không nên mất tin nhắn khi hoạt động bình thường. Tuy nhiên, ta cần hiểu những tình huống cực đoan nào có thể dẫn đến mất tin nhắn:

*   Tin nhắn thường được flush xuống đĩa bất đồng bộ để đạt throughput I/O cao hơn, nên nếu instance sập trước khi flush, tin nhắn sẽ mất.

*   Các replica trong cụm Kafka cần được cấu hình đúng để giữ bản sao dữ liệu hợp lệ. Tính xác định trong đồng bộ dữ liệu rất quan trọng.

## Consumer

Kafka cung cấp nhiều cách commit tin nhắn. Auto-commit có thể xác nhận đã xử lý bản ghi trước khi chúng thực sự được xử lý. Khi consumer sập giữa chừng, một số bản ghi có thể không bao giờ được xử lý.

Một thực hành tốt là kết hợp cả commit đồng bộ và bất đồng bộ: dùng commit bất đồng bộ trong vòng lặp xử lý để có throughput cao hơn, và commit đồng bộ trong phần xử lý ngoại lệ để đảm bảo offset cuối luôn được commit.
