---
title: 'Tech stack của Netflix'
description: 'Khám phá những công nghệ đằng sau hạ tầng streaming của Netflix.'
image: 'https://assets.bytebytego.com/diagrams/0286-netflix-tech-stack.png'
createdAt: '2024-03-15'
draft: false
categories:
  - real-world-case-studies
tags:
  - Architecture
  - Streaming
---

Bài viết này dựa trên nghiên cứu từ nhiều blog kỹ thuật và dự án mã nguồn mở của Netflix. Nếu bạn phát hiện điểm nào chưa chính xác, hãy cho chúng tôi biết.

![](https://assets.bytebytego.com/diagrams/0286-netflix-tech-stack.png)

*   Di động và web: Netflix đã áp dụng Swift và Kotlin để xây dựng ứng dụng di động native. Với ứng dụng web, họ dùng React.

*   Giao tiếp frontend/server: GraphQL.

*   Các service backend: Netflix dựa trên ZUUL, Eureka, framework Spring Boot và những công nghệ khác.

*   Cơ sở dữ liệu: Netflix dùng EV cache, Cassandra, CockroachDB và những cơ sở dữ liệu khác.

*   Nhắn tin/streaming: Netflix dùng Apache Kafka và Fink cho mục đích nhắn tin và streaming.

*   Lưu trữ video: Netflix dùng S3 và Open Connect để lưu trữ video.

*   Xử lý dữ liệu: Netflix dùng Flink và Spark để xử lý dữ liệu, sau đó được trực quan hóa bằng Tableau. Redshift được dùng để xử lý thông tin kho dữ liệu có cấu trúc.

*   CI/CD: Netflix dùng nhiều công cụ như JIRA, Confluence, PagerDuty, Jenkins, Gradle, Chaos Monkey, Spinnaker, Altas và nhiều thứ khác cho quy trình CI/CD.
