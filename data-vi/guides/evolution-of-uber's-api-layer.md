---
title: 'Quá trình tiến hoá lớp API của Uber'
description: 'Tìm hiểu quá trình tiến hoá lớp API của Uber.'
image: 'https://assets.bytebytego.com/diagrams/0397-uber-api-layer.png'
createdAt: '2024-03-14'
draft: false
categories:
  - real-world-case-studies
tags:
  - API Gateway
  - Microservices
---

![](https://assets.bytebytego.com/diagrams/0397-uber-api-layer.png)

API gateway của Uber trải qua 3 giai đoạn chính.

Thế hệ đầu: tiến hoá tự nhiên. Kiến trúc của Uber năm 2014 có hai dịch vụ chính: dispatch và API. Dịch vụ dispatch kết nối hành khách với tài xế, còn dịch vụ API lưu trữ dữ liệu dài hạn về người dùng và chuyến đi.

Thế hệ thứ hai: gateway bao trùm tất cả. Uber áp dụng kiến trúc microservice từ rất sớm. Đến năm 2019, các sản phẩm của Uber được vận hành bởi hơn 2.200 microservice nhờ quyết định kiến trúc này.

Thế hệ thứ ba: tự phục vụ, phi tập trung và phân lớp. Đến đầu năm 2018, Uber đã có các mảng kinh doanh hoàn toàn mới và nhiều ứng dụng mới. Freight, ATG, Elevate, hàng tạp hoá và nhiều mảng khác nằm trong số các mảng kinh doanh đang phát triển. Với một bộ mục tiêu mới, thế hệ thứ ba ra đời.
