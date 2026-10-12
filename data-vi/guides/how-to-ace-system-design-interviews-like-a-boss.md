---
title: 'Làm chủ phỏng vấn thiết kế hệ thống'
description: 'Quy trình 7 bước để toả sáng trong phỏng vấn thiết kế hệ thống.'
image: "https://assets.bytebytego.com/diagrams/0104-how-to-ace-system-design-interviews-like-a-boss.png"
createdAt: '2024-03-14'
draft: false
categories:
  - technical-interviews
tags:
  - "System Design"
  - "Interview Preparation"
---

![System Design Interviews](https://assets.bytebytego.com/diagrams/0104-how-to-ace-system-design-interviews-like-a-boss.png)

Hãy theo quy trình 7 bước này để làm tốt vòng thiết kế hệ thống

## 1. Làm rõ yêu cầu

Ở bước đầu tiên, làm rõ các yêu cầu chức năng và phi chức năng. Đặt câu hỏi để hiểu các tính năng cốt lõi của hệ thống cũng như các khía cạnh phi chức năng như khối lượng dữ liệu, tính sẵn sàng, quy mô, v.v.

## 2. Ước lượng dung lượng

Tiếp theo, ước lượng dung lượng của hệ thống. Tập trung vào các thuộc tính như số người dùng, lưu lượng, nhu cầu lưu trữ/bộ nhớ, và yêu cầu tính toán cùng mạng.

## 3. Tạo thiết kế cấp cao

Chia hệ thống thành các thành phần như ứng dụng client, server, load balancer, database, v.v.

Bắt đầu bằng việc vẽ một sơ đồ khối đơn giản thể hiện các thành phần này và tương tác tiềm năng giữa chúng. Tập trung vào luồng dữ liệu.

## 4. Thiết kế database

Mô hình hoá dữ liệu và chọn loại database phù hợp cho hệ thống. Sau khi xong, tập trung vào schema của database.

## 5. Thiết kế interface

Tiếp theo, tập trung vào các interface của hệ thống. Đây có thể là API endpoint hoặc mô hình sự kiện được trao đổi giữa các thành phần của hệ thống. Đồng thời, chọn cách tiếp cận giao tiếp như REST, GraphQL, gRPC hay hướng sự kiện.

## 6. Khả năng mở rộng và hiệu năng

Giải quyết các khía cạnh mở rộng, hiệu năng và độ trễ của hệ thống bằng cách đề xuất các kỹ thuật sẽ dùng. Ví dụ: mở rộng dọc và ngang, caching, indexing, phi chuẩn hoá, sharding, replication, CDN, v.v.

## 7. Độ tin cậy và khả năng phục hồi

Cuối cùng, giải quyết độ tin cậy và khả năng phục hồi của thiết kế. Xác định các điểm hỏng đơn lẻ và giảm thiểu tác động của chúng.
