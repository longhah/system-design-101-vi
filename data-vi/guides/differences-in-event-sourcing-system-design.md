---
title: 'Khác biệt trong thiết kế hệ thống Event Sourcing'
description: 'Khám phá các sắc thái của thiết kế hệ thống event sourcing và lợi ích.'
image: "https://assets.bytebytego.com/diagrams/0188-event-sourcing.jpeg"
createdAt: "2024-02-08"
draft: false
categories:
  - database-and-storage
tags:
  - "event sourcing"
  - "system design"
---

![](https://assets.bytebytego.com/diagrams/0188-event-sourcing.jpeg)

Thiết kế hệ thống theo mô hình event sourcing như thế nào? Nó khác thiết kế hệ thống thông thường ra sao? Lợi ích là gì? Ta sẽ bàn trong bài này.

Sơ đồ trên cho thấy so sánh giữa thiết kế hệ thống CRUD thông thường và thiết kế hệ thống event sourcing. Ta dùng một hệ thống thương mại điện tử có thể đặt hàng và thanh toán để minh hoạ cách event sourcing hoạt động.

Mô hình event sourcing được dùng để thiết kế hệ thống có tính xác định (determinism). Điều này thay đổi triết lý của thiết kế hệ thống thông thường.
