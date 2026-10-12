---
title: 'Bảng tóm tắt xây dựng API an toàn'
description: 'Các chiến lược ngắn gọn để xây dựng API an toàn, bảo vệ ứng dụng của bạn.'
image: https://assets.bytebytego.com/diagrams/0064-a-cheatsheet-to-build-secure-apis.png
createdAt: '2024-02-23'
draft: false
categories:
  - api-web-development
tags:
  - API Security
  - Security
---

![](https://assets.bytebytego.com/diagrams/0064-a-cheatsheet-to-build-secure-apis.png)

Một API không an toàn có thể làm tổn hại toàn bộ ứng dụng của bạn. Hãy tuân theo các chiến lược sau để giảm thiểu rủi ro:

## Dùng HTTPS

- Mã hoá dữ liệu khi truyền và bảo vệ trước tấn công man-in-the-middle.
- Điều này đảm bảo dữ liệu không bị can thiệp trong quá trình truyền.

## Giới hạn tần suất (Rate Limiting) và Throttling
- Rate limiting ngăn tấn công DoS bằng cách giới hạn yêu cầu từ một IP hoặc người dùng.
- Mục tiêu là đảm bảo công bằng và ngăn lạm dụng.

## Kiểm tra đầu vào (Validation)
- Phòng thủ trước tấn công injection và định dạng dữ liệu bất ngờ.
- Kiểm tra header, đầu vào và payload.

## Xác thực (Authentication) và phân quyền (Authorization)
- Đừng dùng basic auth để xác thực.
- Thay vào đó, dùng cách xác thực chuẩn như JWT
  * Dùng khoá ngẫu nhiên khó đoán làm JWT secret
  * Đặt thời hạn token ngắn
- Với phân quyền, dùng OAuth

## Dùng kiểm soát truy cập theo vai trò (RBAC)
- RBAC đơn giản hoá việc quản lý truy cập cho API và giảm rủi ro hành động trái phép.
- Kiểm soát chi tiết quyền của người dùng dựa trên vai trò.

## Giám sát
- Giám sát API là chìa khoá để phát hiện sớm vấn đề và mối đe doạ.
  - Dùng các công cụ như Kibana, Cloudwatch, Datadog và Slack để giám sát
  - Đừng log dữ liệu nhạy cảm như thông tin thẻ tín dụng, mật khẩu, thông tin xác thực, v.v.
