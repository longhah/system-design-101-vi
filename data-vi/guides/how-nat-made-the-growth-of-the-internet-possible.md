---
title: 'NAT đã giúp internet tăng trưởng như thế nào'
description: 'Khám phá cách NAT tạo điều kiện cho sự mở rộng của internet.'
image: 'https://assets.bytebytego.com/diagrams/0231-http-header.png'
createdAt: '2024-01-29'
draft: false
categories:
  - api-web-development
tags:
  - NAT
  - Networking
---

![](https://assets.bytebytego.com/diagrams/0231-http-header.png)

Network Address Translation (NAT) là quá trình đã giúp cho sự tăng trưởng của Internet trở nên khả thi.

Nhưng nó hoạt động thế nào?

1. Trong môi trường doanh nghiệp hoặc gia đình, nhiều thiết bị (điện thoại, máy tính, v.v.) chia sẻ một router với một địa chỉ IP công khai duy nhất.
2. Khi một thiết bị muốn truy cập internet, nó gửi request đến router của bạn. Request chứa địa chỉ IP riêng của thiết bị.
3. Quá trình NAT của router thay thế IP riêng bằng IP công khai của router.
4. Request đã sửa đổi được gửi lên internet.
5. Khi phản hồi quay về, NAT kiểm tra bản ghi của mình và thay thế IP công khai bằng đúng IP riêng. Nó gửi phản hồi đến đúng thiết bị.

NAT có một số công dụng quan trọng:

*   **Tiết kiệm địa chỉ IP công khai:** Nếu không có NAT, địa chỉ IPv4 sẽ cạn kiệt nhanh hơn nhiều, hạn chế nghiêm trọng sự tăng trưởng của Internet.
*   **Cho phép chia sẻ:** Nó cho phép nhiều thiết bị chia sẻ một địa chỉ IP công khai duy nhất.
*   **Hoạt động như một firewall cơ bản:** NAT hoạt động như một firewall cơ bản, che giấu các địa chỉ IP nội bộ.
*   **Dễ quản lý mạng:** NAT cũng giúp quản lý các mạng lớn dễ dàng hơn.
