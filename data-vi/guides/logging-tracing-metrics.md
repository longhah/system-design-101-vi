---
title: 'Logging, Tracing và Metrics'
description: 'Hiểu về logging, tracing và metrics cho khả năng quan sát hệ thống.'
image: "https://assets.bytebytego.com/diagrams/0264-logging-tracing-metrics.png"
createdAt: "2024-03-11"
draft: false
categories:
  - devops-cicd
tags:
  - "observability"
  - "monitoring"
---

Logging, tracing và metrics là 3 trụ cột của khả năng quan sát hệ thống (observability). Sơ đồ dưới đây trình bày định nghĩa và kiến trúc điển hình của chúng.

![](https://assets.bytebytego.com/diagrams/0264-logging-tracing-metrics.png)

## Logging

Logging ghi lại các sự kiện rời rạc trong hệ thống. Ví dụ, ta có thể ghi lại một request đến hoặc một lần truy cập cơ sở dữ liệu như một sự kiện. Nó có khối lượng lớn nhất. Stack ELK (Elastic-Logstash-Kibana) thường được dùng để xây dựng nền tảng phân tích log. Ta thường định nghĩa một định dạng log chuẩn để các nhóm khác nhau triển khai, nhờ đó có thể tận dụng từ khóa khi tìm kiếm giữa khối lượng log khổng lồ.

## Tracing

Tracing thường gắn với phạm vi một request. Ví dụ, một request của người dùng đi qua API gateway, load balancer, service A, service B và cơ sở dữ liệu, và có thể được trực quan hóa trong các hệ thống tracing. Điều này hữu ích khi ta cố gắng xác định điểm nghẽn trong hệ thống. Chúng tôi dùng OpenTelemetry để minh họa kiến trúc điển hình, thống nhất cả 3 trụ cột trong một framework duy nhất.

## Metrics

Metrics thường là thông tin có thể tổng hợp từ hệ thống. Ví dụ, QPS của service, độ nhạy của API, độ trễ của service, v.v. Dữ liệu thô được ghi vào các cơ sở dữ liệu chuỗi thời gian như InfluxDB. Prometheus kéo dữ liệu và biến đổi dữ liệu dựa trên các quy tắc cảnh báo đã định trước. Sau đó dữ liệu được gửi tới Grafana để hiển thị hoặc tới alert manager, nơi sẽ gửi email, SMS, thông báo Slack hoặc cảnh báo.
