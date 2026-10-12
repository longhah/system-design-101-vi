---
title: '10 thành phần thiết yếu của một ứng dụng web production'
description: 'Khám phá 10 thành phần chính để xây dựng ứng dụng web vững chắc.'
image: 'https://assets.bytebytego.com/diagrams/0395-typical-architecture-of-a-web-application.png'
createdAt: '2024-02-20'
draft: false
categories:
  - api-web-development
tags:
  - Web Architecture
  - System Design
---

![](https://assets.bytebytego.com/diagrams/0395-typical-architecture-of-a-web-application.png)

1. Mọi thứ bắt đầu từ các pipeline CI/CD triển khai code lên các máy chủ. Các công cụ như Jenkins và GitHub hỗ trợ ở bước này.
2. Yêu cầu của người dùng xuất phát từ trình duyệt web. Sau khi phân giải DNS, các yêu cầu đến máy chủ ứng dụng.
3. Load balancer và reverse proxy (như Nginx và HAProxy) phân phối đều yêu cầu của người dùng đến các máy chủ ứng dụng web.
4. Yêu cầu cũng có thể được phục vụ bởi Content Delivery Network (CDN).
5. Ứng dụng web giao tiếp với các dịch vụ backend qua API.
6. Các dịch vụ backend tương tác với máy chủ cơ sở dữ liệu hoặc distributed cache để cung cấp dữ liệu.
7. Các tác vụ nặng và chạy lâu được đưa đến job worker thông qua hàng đợi công việc (job queue).
8. Dịch vụ tìm kiếm toàn văn (full-text search) hỗ trợ chức năng tìm kiếm. Các công cụ như Elasticsearch và Apache Solr giúp được ở đây.
9. Các công cụ giám sát (như Sentry, Grafana và Prometheus) lưu log và giúp phân tích dữ liệu để đảm bảo mọi thứ hoạt động tốt.
10. Khi có sự cố, các dịch vụ cảnh báo thông báo cho lập trình viên qua các nền tảng như Slack để xử lý nhanh chóng.
