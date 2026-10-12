---
title: 'Kiến trúc cốt lõi của Reddit'
description: 'Tổng quan kiến trúc của Reddit để phục vụ hàng triệu người dùng.'
image: 'https://assets.bytebytego.com/diagrams/0356-the-core-reddit-architecture.png'
createdAt: '2024-03-06'
draft: false
categories:
  - real-world-case-studies
tags:
  - Architecture
  - Social Media
---

![](https://assets.bytebytego.com/diagrams/0356-the-core-reddit-architecture.png)

Một cái nhìn nhanh về kiến trúc cốt lõi của Reddit giúp nó phục vụ hơn 1 tỷ người dùng mỗi tháng.

Thông tin này dựa trên nghiên cứu từ nhiều blog kỹ thuật của Reddit. Nhưng vì kiến trúc luôn phát triển, một số khía cạnh có thể đã thay đổi.

Các điểm chính trong kiến trúc của Reddit như sau:

*   Reddit dùng Content Delivery Network (CDN) của Fastly làm lớp mặt tiền cho ứng dụng.
*   Reddit bắt đầu dùng jQuery vào đầu năm 2009. Sau đó, họ chuyển sang dùng Typescript và hiện đã chuyển sang các framework Node.js hiện đại. Qua nhiều năm, Reddit cũng đã xây dựng ứng dụng di động cho Android và iOS.
*   Trong application stack, load balancer nằm ở phía trước và định tuyến các request đến các service phù hợp.
*   Reddit khởi đầu là một ứng dụng monolithic dựa trên Python nhưng từ đó đã bắt đầu chuyển sang microservices xây dựng bằng Go.
*   Reddit dùng GraphQL rất nhiều cho layer API của mình. Vào đầu năm 2021, họ bắt đầu chuyển sang GraphQL Federation, một cách kết hợp nhiều GraphQL API nhỏ hơn được gọi là Domain Graph Services (DGS). Năm 2022, nhóm GraphQL tại Reddit đã thêm nhiều subgraph Go mới cho các entity cốt lõi của Reddit, qua đó tách nhỏ GraphQL monolith.
*   Từ góc độ lưu trữ dữ liệu, Reddit dựa vào Postgres cho data model cốt lõi. Để giảm tải cho database, họ dùng memcached phía trước Postgres. Họ cũng dùng Cassandra khá nhiều cho các tính năng mới, chủ yếu nhờ các thuộc tính về khả năng chịu lỗi và tính sẵn sàng của nó.
*   Để hỗ trợ replication dữ liệu và duy trì tính nhất quán của cache, Reddit dùng Debezium để chạy quy trình Change Data Capture.
*   Các thao tác tốn kém như người dùng vote hoặc gửi link được đưa vào async job queue qua RabbitMQ và được xử lý bởi các job worker. Đối với việc kiểm tra an toàn nội dung và kiểm duyệt, họ dùng Kafka để truyền dữ liệu theo thời gian thực nhằm chạy các rule trên đó.
*   Reddit dùng AWS và Kubernetes làm nền tảng hosting cho nhiều ứng dụng và service nội bộ khác nhau.
*   Về triển khai và hạ tầng, họ dùng Spinnaker, Drone CI và Terraform.
