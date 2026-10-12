---
title: '10 đánh đổi trong thiết kế hệ thống bạn không thể bỏ qua'
description: 'Khám phá 10 đánh đổi then chốt trong thiết kế hệ thống để có kiến trúc vững chắc.'
image: "https://assets.bytebytego.com/diagrams/0026-10-system-design-trade-offs-you-cannot-ignore.png"
createdAt: "2024-03-03"
draft: false
categories:
  - software-architecture
tags:
  - System Design
  - Tradeoffs
---

![System Design Tradeoffs](https://assets.bytebytego.com/diagrams/0026-10-system-design-trade-offs-you-cannot-ignore.png)

Nếu bạn không biết các đánh đổi (trade-off), bạn KHÔNG HIỂU thiết kế hệ thống.

## 1. Mở rộng theo chiều dọc và chiều ngang

Mở rộng theo chiều dọc (vertical scaling) là thêm tài nguyên (CPU, RAM) cho một máy chủ hiện có.

Mở rộng theo chiều ngang (horizontal scaling) là thêm nhiều máy chủ vào nhóm.

## 2. SQL và NoSQL

Cơ sở dữ liệu SQL tổ chức dữ liệu thành các bảng gồm hàng và cột.

NoSQL phù hợp với các ứng dụng cần schema linh hoạt.

## 3. Xử lý theo lô và xử lý luồng

Xử lý theo lô (batch) là thu thập dữ liệu rồi xử lý một lần. Ví dụ: các tiến trình tính cước hằng ngày.

Xử lý luồng (stream) xử lý dữ liệu theo thời gian thực. Ví dụ: các tiến trình phát hiện gian lận.

## 4. Chuẩn hoá và phi chuẩn hoá

Chuẩn hoá (normalization) tách dữ liệu thành các bảng liên quan để mỗi thông tin chỉ được lưu một lần.

Phi chuẩn hoá (denormalization) gộp dữ liệu vào ít bảng hơn để truy vấn nhanh hơn.

## 5. Tính nhất quán và tính sẵn sàng

Tính nhất quán (consistency) là đảm bảo lần nào cũng nhận được dữ liệu mới nhất.

Tính sẵn sàng (availability) là đảm bảo hệ thống luôn hoạt động, ngay cả khi một số phần gặp sự cố.

## 6. Nhất quán mạnh và nhất quán cuối cùng

Nhất quán mạnh (strong consistency) là khi cập nhật dữ liệu được phản ánh ngay lập tức.

Nhất quán cuối cùng (eventual consistency) là khi cập nhật dữ liệu bị trễ một lúc trước khi có mặt trên các node.

## 7. REST và GraphQL

Với REST, bạn lấy dữ liệu bằng cách truy cập nhiều endpoint.

Với GraphQL, bạn lấy dữ liệu hiệu quả hơn nhờ các truy vấn cụ thể, nhưng chi phí thiết kế cao hơn.

## 8. Có trạng thái và phi trạng thái

Hệ thống có trạng thái (stateful) ghi nhớ các tương tác trước đó.

Hệ thống phi trạng thái (stateless) không theo dõi các tương tác trước đó.

## 9. Read-through cache và write-through cache

Read-through cache nạp dữ liệu từ cơ sở dữ liệu khi cache miss.

Write-through cache ghi đồng thời cập nhật dữ liệu vào cache và nơi lưu trữ.

## 10. Xử lý đồng bộ và bất đồng bộ

Trong xử lý đồng bộ, các tác vụ được thực hiện lần lượt, cái này sau cái kia.

Trong xử lý bất đồng bộ, tác vụ có thể chạy nền. Có thể bắt đầu tác vụ mới mà không cần chờ tác vụ trước.
