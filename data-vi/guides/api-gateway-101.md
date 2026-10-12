---
title: 'API Gateway 101'
description: 'Tìm hiểu cơ bản về API Gateway: chức năng, lợi ích và hơn thế nữa.'
image: 'https://assets.bytebytego.com/diagrams/0074-api-gateway-101.png'
createdAt: '2024-02-15'
draft: false
categories:
  - api-web-development
tags:
  - API Gateway
  - Microservices
---

![](https://assets.bytebytego.com/diagrams/0074-api-gateway-101.png)

API gateway là một máy chủ đóng vai trò front-end của API: nhận yêu cầu API, áp dụng chính sách throttling và bảo mật, chuyển yêu cầu đến dịch vụ back-end rồi trả kết quả phù hợp về cho client.

Về cơ bản, nó là bên trung gian giữa client và server, quản lý và tối ưu lưu lượng API.

**Các chức năng chính của API Gateway**

*   **Định tuyến yêu cầu:** Chuyển các yêu cầu API đến dịch vụ backend phù hợp.
*   **Cân bằng tải:** Phân phối yêu cầu trên nhiều máy chủ để không máy chủ nào bị quá tải.
*   **Bảo mật:** Triển khai các biện pháp bảo mật như xác thực, phân quyền và mã hoá dữ liệu.
*   **Giới hạn tần suất và Throttling:** Kiểm soát số yêu cầu một client có thể gửi trong một khoảng thời gian.
*   **API Composition:** Gộp nhiều yêu cầu API backend thành một yêu cầu frontend để tối ưu hiệu năng.
*   **Caching:** Lưu tạm phản hồi để giảm nhu cầu xử lý lặp lại.
