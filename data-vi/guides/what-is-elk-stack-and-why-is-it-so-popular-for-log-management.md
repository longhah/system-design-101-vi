---
title: 'ELK Stack là gì và vì sao nó phổ biến?'
description: 'Tìm hiểu về ELK Stack: Elasticsearch, Logstash và Kibana.'
image: "https://assets.bytebytego.com/diagrams/0183-elk.jpg"
createdAt: "2024-02-15"
draft: false
categories:
  - caching-performance
tags:
  - "ELK Stack"
  - "Log Management"
---

![](https://assets.bytebytego.com/diagrams/0183-elk.jpg)

ELK Stack gồm ba sản phẩm mã nguồn mở. ELK là viết tắt của Elasticsearch, Logstash và Kibana.

*   Elasticsearch là một engine tìm kiếm toàn văn và phân tích, sử dụng engine tìm kiếm Apache Lucene làm thành phần lõi.

*   Logstash thu thập dữ liệu từ mọi loại edge collector, sau đó biến đổi dữ liệu và gửi đến nhiều đích khác nhau để xử lý hoặc trực quan hoá tiếp.

Để mở rộng việc thu nạp dữ liệu ở edge, một sản phẩm mới là Beats sau này được phát triển như các agent nhẹ cài trên edge host để thu thập và gửi log tới Logstash.

*   Kibana là lớp trực quan hoá, nơi người dùng phân tích và trực quan hoá dữ liệu.

Sơ đồ trên cho thấy ELK Stack hoạt động như thế nào:

## Luồng hoạt động của ELK Stack

Bước 1 - Beats thu thập dữ liệu từ nhiều nguồn khác nhau. Ví dụ, Filebeat và Winlogbeat làm việc với log, còn Packetbeat làm việc với lưu lượng mạng.

Bước 2 - Beats gửi dữ liệu tới Logstash để tổng hợp và biến đổi. Nếu làm việc với lượng dữ liệu khổng lồ, ta có thể thêm message queue (Kafka) để tách rời producer và consumer của dữ liệu.

Bước 3 - Logstash ghi dữ liệu vào Elasticsearch để đánh index và lưu trữ.

Bước 4 - Kibana xây dựng trên nền Elasticsearch và cung cấp cho người dùng nhiều công cụ tìm kiếm cùng dashboard để trực quan hoá dữ liệu.

ELK Stack khá tiện lợi cho việc khắc phục sự cố và giám sát. Nó trở nên phổ biến nhờ cung cấp một bộ công cụ đơn giản mà mạnh mẽ trong lĩnh vực phân tích log, với mức giá hợp lý.
