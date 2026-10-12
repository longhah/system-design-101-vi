---
title: 'GraphQL hoạt động thế nào tại LinkedIn'
description: 'Tìm hiểu cách LinkedIn dùng GraphQL để cải thiện quy trình phát triển.'
image: 'https://assets.bytebytego.com/diagrams/0209-graphql-linkedin.jpeg'
createdAt: '2024-02-12'
draft: false
categories:
  - api-web-development
tags:
  - GraphQL
  - LinkedIn
---

![](https://assets.bytebytego.com/diagrams/0209-graphql-linkedin.jpeg)

Sơ đồ trên cho thấy cách LinkedIn áp dụng GraphQL.

"Chuyển sang GraphQL là một sáng kiến lớn, thay đổi quy trình phát triển của hàng nghìn kỹ sư..." \[1\]

Quy trình tổng thể sau khi áp dụng GraphQL gồm 3 phần:

## Phần 1 - Sửa và kiểm thử một query

**Bước 1-2:** Lập trình viên phía client phát triển một query và kiểm thử với các dịch vụ backend.

## Phần 2 - Đăng ký một query

**Bước 3-4:** Lập trình viên phía client commit query và publish nó lên query registry.

## Phần 3 - Dùng trong production

**Bước 5:** Query được phát hành cùng với code client.

**Bước 6-7:** Metadata định tuyến được kèm theo mỗi query đã đăng ký. Metadata này được dùng ở tầng định tuyến lưu lượng để định tuyến các request đến đúng service cluster.

**Bước 8:** Các query đã đăng ký được cache tại runtime của service.

**Bước 9:** Query mẫu đi đến identity service trước để lấy thông tin thành viên, rồi đến organization service để lấy thông tin công ty.

LinkedIn không triển khai GraphQL gateway vì hai lý do:

1.  Tránh thêm một chặng mạng
2.  Tránh điểm hỏng đơn lẻ (single point of failure)
