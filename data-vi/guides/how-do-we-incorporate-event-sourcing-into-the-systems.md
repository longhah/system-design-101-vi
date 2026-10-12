---
title: 'Tích hợp Event Sourcing vào hệ thống như thế nào?'
description: 'Khám phá cách tích hợp Event Sourcing: từ kho lưu trữ NYT đến microservice.'
image: "https://assets.bytebytego.com/diagrams/0037-use-cases-for-event-sourcing.png"
createdAt: "2024-02-20"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "event sourcing"
  - "microservices"
---

![](https://assets.bytebytego.com/diagrams/0037-use-cases-for-event-sourcing.png)

Event sourcing thay đổi mô hình lập trình từ lưu trữ trạng thái sang lưu trữ sự kiện. Event store là nguồn sự thật. Hãy xem ba ví dụ.

## New York Times

Website của tờ báo lưu mọi bài viết, hình ảnh và dòng tác giả từ năm 1851 trong event store. Dữ liệu thô sau đó được phi chuẩn hoá thành các view khác nhau và đưa vào các node ElasticSearch khác nhau để tìm kiếm trên website.

## CDC (Change Data Capture)

Connector CDC kéo dữ liệu từ các bảng và biến đổi thành sự kiện. Các sự kiện này được đẩy vào Kafka và các sink khác tiêu thụ sự kiện từ Kafka.

## Microservice Connector

Ta cũng có thể dùng mô hình event sourcing để truyền sự kiện giữa các microservice. Ví dụ, dịch vụ giỏ hàng tạo ra nhiều sự kiện khi thêm hoặc xoá sản phẩm khỏi giỏ. Kafka broker đóng vai trò event store, và các dịch vụ khác gồm fraud service, billing service và email service tiêu thụ sự kiện từ event store. Vì sự kiện là nguồn sự thật, mỗi dịch vụ có thể tự quyết định mô hình miền nghiệp vụ của mình.
