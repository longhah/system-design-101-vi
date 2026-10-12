---
title: 'Top 6 mẫu nhắn tin trên cloud'
description: 'Khám phá 6 mẫu nhắn tin cloud chính cho hệ thống phân tán.'
image: "https://assets.bytebytego.com/diagrams/0378-top-6-cloud-messaging-patterns.png"
createdAt: "2024-02-26"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Cloud Messaging"
  - "Design Patterns"
---

Các service giao tiếp với nhau như thế nào? Sơ đồ dưới đây cho thấy 6 mẫu nhắn tin trên cloud.

![](https://assets.bytebytego.com/diagrams/0378-top-6-cloud-messaging-patterns.png)

## Asynchronous Request-Reply

Mẫu này nhằm mang lại tính xác định cho các tác vụ backend chạy lâu. Nó tách rời việc xử lý ở backend khỏi các client frontend.

Trong sơ đồ dưới đây, client thực hiện một lời gọi đồng bộ đến API, kích hoạt một thao tác chạy lâu ở backend. API trả về mã trạng thái HTTP 202 (Accepted), xác nhận rằng request đã được nhận để xử lý.

## Publisher-Subscriber

Mẫu này nhằm tách rời bên gửi khỏi consumer, và tránh việc bên gửi bị chặn để chờ phản hồi.

## Claim Check

Mẫu này giải quyết việc truyền các message lớn. Nó lưu toàn bộ payload của message vào một database và chỉ truyền tham chiếu đến message, tham chiếu này sẽ được dùng sau đó để lấy payload từ database.

## Priority Queue

Mẫu này ưu tiên các request gửi đến service để những request có độ ưu tiên cao hơn được nhận và xử lý nhanh hơn những request có độ ưu tiên thấp hơn.

## Saga

Saga được dùng để quản lý tính nhất quán dữ liệu giữa nhiều service trong hệ thống phân tán, đặc biệt trong kiến trúc microservices nơi mỗi service quản lý database riêng.

Mẫu saga giải quyết thách thức duy trì tính nhất quán dữ liệu mà không dựa vào distributed transaction, vốn khó mở rộng và có thể ảnh hưởng tiêu cực đến hiệu năng hệ thống.

## Competing Consumers

Mẫu này cho phép nhiều consumer đồng thời xử lý các message nhận được trên cùng một kênh nhắn tin. Không cần cấu hình sự phối hợp phức tạp giữa các consumer. Tuy nhiên, mẫu này không đảm bảo được thứ tự của message.
