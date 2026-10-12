---
title: 'Tech stack của Netflix - Cơ sở dữ liệu'
description: 'Netflix dùng nhiều loại cơ sở dữ liệu khác nhau để vận hành streaming ở quy mô lớn.'
image: 'https://assets.bytebytego.com/diagrams/0098-databases-used-in-netflix.jpg'
createdAt: '2024-02-26'
draft: false
categories:
  - real-world-case-studies
tags:
  - Databases
  - Tech Stack
---

![sơ đồ](https://assets.bytebytego.com/diagrams/0098-databases-used-in-netflix.jpg)

Đội kỹ thuật Netflix chọn nhiều loại cơ sở dữ liệu khác nhau để vận hành streaming ở quy mô lớn.

*   **Cơ sở dữ liệu quan hệ:** Netflix chọn MySql cho các giao dịch thanh toán, thuê bao, thuế và doanh thu. Họ cũng dùng CockroachDB để hỗ trợ kiến trúc active-active đa vùng, giao dịch toàn cầu và các luồng data pipeline.

*   **Cơ sở dữ liệu dạng cột:** Netflix chủ yếu dùng chúng cho mục đích phân tích. Họ dùng Redshift và Druid để lưu dữ liệu có cấu trúc, Spark và xử lý data pipeline, và Tableau để trực quan hóa dữ liệu.

*   **Cơ sở dữ liệu key-value:** Netflix chủ yếu dùng EVCache được xây dựng trên nền Memcached. EVCache đã đồng hành cùng Netflix hơn 10 năm và được dùng cho hầu hết các service, cache nhiều loại dữ liệu như Trang chủ Netflix và Gợi ý cá nhân hóa.

*   **Cơ sở dữ liệu cột rộng (Wide-column):** Cassandra thường là lựa chọn mặc định tại Netflix. Họ dùng nó cho hầu hết mọi thứ, bao gồm thông tin Video/Diễn viên, Dữ liệu người dùng, Thông tin thiết bị và Lịch sử xem.

*   **Cơ sở dữ liệu chuỗi thời gian:** Netflix tự xây dựng một cơ sở dữ liệu trong bộ nhớ mã nguồn mở tên là Atlas để lưu trữ và tổng hợp metrics.

*   **Dữ liệu phi cấu trúc:** S3 là lựa chọn mặc định và lưu gần như mọi thứ liên quan tới file Hình ảnh/Video/Metrics/Log. Apache Iceberg cũng được dùng cùng S3 để lưu trữ dữ liệu lớn.

Nếu bạn làm việc tại một công ty lớn và muốn chia sẻ về tech stack của công ty mình, hãy liên hệ với tôi. Mặc định, mọi trao đổi sẽ được xử lý ẩn danh.
