---
title: 'Tech stack của Uber'
description: 'Khám phá tech stack vận hành mạng lưới vận tải thời gian thực của Uber.'
image: 'https://assets.bytebytego.com/diagrams/0124-uber-tech-stack-overall.png'
createdAt: '2024-03-10'
draft: false
categories:
  - real-world-case-studies
tags:
  - Architecture
  - Scalability
---

![](https://assets.bytebytego.com/diagrams/0124-uber-tech-stack-overall.png)

Bài viết này dựa trên nghiên cứu từ nhiều blog kỹ thuật và dự án open-source của Uber. Nếu bạn phát hiện điểm nào chưa chính xác, hãy thoải mái cho chúng tôi biết. Các liên kết tương ứng được thêm ở phần bình luận.

**Web frontend:** Uber xây dựng Fusion.js như một React framework hiện đại để tạo các ứng dụng web mạnh mẽ. Họ cũng phát triển visualization.js cho các tình huống trực quan hoá dữ liệu không gian địa lý.

**Phía mobile:** Uber xây dựng RIB đa nền tảng với kiến trúc VIPER thay vì MVC. Kiến trúc này có thể làm việc với nhiều ngôn ngữ khác nhau: Swift cho iOS và Java cho Android.

**Service mesh:** Uber xây dựng Uber Gateway như một cấu hình động bên trên NGINX. Service này dùng gRPC và QUIC cho giao tiếp client-server, và Apache Thrift để định nghĩa API.

**Phía service:** Uber xây dựng một configuration store hợp nhất tên Flipr (sau đổi thành UCDP), H3 như thư viện location-index store. Họ dùng Spring Boot cho service viết bằng Java, uAct cho kiến trúc hướng sự kiện và Cadence cho điều phối workflow bất đồng bộ.

**Phía database:** OLTP chủ yếu dùng DocStore nhất quán mạnh, sử dụng MySQL và PostgreSQL cùng database engine RocksDB.

**Big data:** được quản lý qua họ Hadoop. Hudi và Parquet được dùng làm định dạng file, Alluxio làm cache. Dữ liệu chuỗi thời gian được lưu trong Pinot và AresDB.

**Xử lý dữ liệu:** Hive, Spark và framework thu nạp dữ liệu open-source Marmaray. Middleware messaging và streaming gồm Apache Kafka và Apache Flink.

**Phía DevOps:** Uber dùng Monorepo với môi trường phát triển được đơn giản hoá gọi là devpod. Continuous delivery được quản lý qua Netflix Spinnaker, metrics phát ra uMetric, cảnh báo trên uMonitor và cơ sở dữ liệu observability nhất quán M3.
