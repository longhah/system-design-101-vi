---
title: '9 thành phần thiết yếu của một ứng dụng microservice production'
description: 'Khám phá 9 thành phần chính để xây dựng ứng dụng microservice vững chắc.'
image: "https://assets.bytebytego.com/diagrams/0020-9-essential-components-of-production-microservice-app.png"
createdAt: "2024-03-04"
draft: false
categories:
  - software-architecture
tags:
  - Microservices
  - Architecture
---

![](https://assets.bytebytego.com/diagrams/0020-9-essential-components-of-production-microservice-app.png)

## 1. API Gateway

Gateway cung cấp một điểm vào thống nhất cho các ứng dụng client. Nó xử lý định tuyến, lọc và cân bằng tải.

## 2. Service Registry

Service registry chứa thông tin chi tiết của tất cả các dịch vụ. Gateway tìm dịch vụ thông qua registry. Ví dụ: Consul, Eureka, Zookeeper, v.v.

## 3. Tầng dịch vụ (Service Layer)

Mỗi microservice phục vụ một chức năng nghiệp vụ cụ thể và có thể chạy trên nhiều instance. Các dịch vụ này có thể xây dựng bằng các framework như Spring Boot, NestJS, v.v.

## 4. Authorization Server

Dùng để bảo vệ các microservice và quản lý danh tính cùng kiểm soát truy cập. Các công cụ như Keycloak, Azure AD và Okta có thể hỗ trợ ở đây.

## 5. Lưu trữ dữ liệu

Các cơ sở dữ liệu như PostgreSQL và MySQL có thể lưu dữ liệu ứng dụng do các dịch vụ tạo ra.

## 6. Distributed Caching

Caching là cách tuyệt vời để tăng hiệu năng ứng dụng. Các lựa chọn gồm giải pháp caching như Redis, Couchbase, Memcached, v.v.

## 7. Giao tiếp microservice bất đồng bộ

Dùng các nền tảng như Kafka và RabbitMQ để hỗ trợ giao tiếp bất đồng bộ giữa các microservice.

## 8. Trực quan hoá metric

Microservice có thể được cấu hình để đẩy metric lên Prometheus, và các công cụ như Grafana giúp trực quan hoá chúng.

## 9. Tập hợp và trực quan hoá log

Log do các dịch vụ tạo ra được tập hợp bằng Logstash, lưu trong Elasticsearch và trực quan hoá bằng Kibana.
