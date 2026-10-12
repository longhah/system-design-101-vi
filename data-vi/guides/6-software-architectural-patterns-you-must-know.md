---
title: '6 mẫu kiến trúc phần mềm bạn phải biết'
description: 'Khám phá 6 mẫu kiến trúc phần mềm chính để giải quyết vấn đề hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0008-6-software-architectural-patterns-you-must-know.png"
createdAt: "2024-03-08"
draft: false
categories:
  - software-architecture
tags:
  - "Architecture"
  - "Design Patterns"
---

![Software Architectural Patterns](https://assets.bytebytego.com/diagrams/0008-6-software-architectural-patterns-you-must-know.png)

Chọn đúng mẫu kiến trúc phần mềm là điều thiết yếu để giải quyết vấn đề hiệu quả.

## 1. Kiến trúc phân tầng (Layered Architecture)

Mỗi tầng đảm nhận một vai trò riêng biệt và rõ ràng trong ứng dụng.

Rất tốt cho các ứng dụng cần xây dựng nhanh. Mặt trái là mã nguồn có thể trở nên lộn xộn nếu không tuân thủ các quy tắc phù hợp.

## 2. Kiến trúc Microservices

Chia một hệ thống lớn thành các thành phần nhỏ hơn, dễ quản lý hơn.

Hệ thống xây dựng theo microservices có khả năng chịu lỗi. Ngoài ra, mỗi thành phần có thể mở rộng độc lập. Mặt trái là có thể làm tăng độ phức tạp của ứng dụng.

## 3. Kiến trúc hướng sự kiện (Event-Driven Architecture)

Các dịch vụ giao tiếp với nhau bằng cách phát ra các sự kiện mà dịch vụ khác có thể tiêu thụ hoặc không.

Phong cách này thúc đẩy liên kết lỏng giữa các thành phần. Tuy nhiên, việc kiểm thử từng thành phần trở nên khó khăn.

## 4. Kiến trúc Client-Server

Gồm hai thành phần chính - client và server - giao tiếp qua mạng.

Rất tốt cho các dịch vụ thời gian thực. Tuy nhiên, server có thể trở thành điểm lỗi duy nhất (single point of failure).

## 5. Kiến trúc dựa trên Plugin

Mẫu này gồm hai loại thành phần - hệ thống lõi và các plugin. Các module plugin là thành phần độc lập cung cấp chức năng chuyên biệt.

Rất tốt cho các ứng dụng cần mở rộng dần theo thời gian như IDE. Tuy nhiên, thay đổi phần lõi là khó.

## 6. Kiến trúc lục giác (Hexagonal Architecture)

Mẫu này tạo ra một lớp trừu tượng bảo vệ phần lõi của ứng dụng và cô lập nó khỏi các tích hợp bên ngoài để có tính module hoá tốt hơn. Còn được gọi là kiến trúc ports and adapters.

Mặt trái là mẫu này có thể làm tăng thời gian phát triển và độ khó khi học.
