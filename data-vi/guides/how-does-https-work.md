---
title: 'HTTPS hoạt động thế nào?'
description: 'Tìm hiểu cách HTTPS mã hoá dữ liệu để giao tiếp an toàn qua internet.'
image: "https://assets.bytebytego.com/diagrams/0220-how-does-https-work.png"
createdAt: "2024-03-13"
draft: false
categories:
  - security
tags:
  - "HTTPS"
  - "Encryption"
---

![](https://assets.bytebytego.com/diagrams/0220-how-does-https-work.png)

Hypertext Transfer Protocol Secure (HTTPS) là phần mở rộng của Hypertext Transfer Protocol (HTTP.) HTTPS truyền dữ liệu được mã hoá bằng Transport Layer Security (TLS.) Nếu dữ liệu bị chặn trên mạng, kẻ chặn chỉ nhận được mã nhị phân.

## Dữ liệu được mã hoá và giải mã như thế nào?

Bước 1 - Client (trình duyệt) và server thiết lập kết nối TCP.

Bước 2 - Client gửi "client hello" đến server. Thông điệp chứa tập các thuật toán mã hoá cần thiết (cipher suite) và phiên bản TLS mới nhất mà nó hỗ trợ. Server phản hồi bằng "server hello" để trình duyệt biết liệu nó có hỗ trợ các thuật toán và phiên bản TLS đó không.

Sau đó server gửi chứng chỉ SSL cho client. Chứng chỉ chứa public key, hostname, ngày hết hạn, v.v. Client xác thực chứng chỉ.

Bước 3 - Sau khi xác thực chứng chỉ SSL, client sinh một session key và mã hoá nó bằng public key. Server nhận session key đã mã hoá và giải mã bằng private key.

Bước 4 - Giờ cả client và server đều giữ cùng một session key (mã hoá đối xứng), dữ liệu được mã hoá sẽ truyền trong một kênh hai chiều an toàn.

## Vì sao HTTPS chuyển sang mã hoá đối xứng khi truyền dữ liệu?

Có hai lý do chính:

*   **Bảo mật:** Mã hoá bất đối xứng chỉ đi một chiều. Nghĩa là nếu server cố gửi dữ liệu đã mã hoá trở lại client, ai cũng có thể giải mã dữ liệu bằng public key.

*   **Tài nguyên server:** Mã hoá bất đối xứng tốn khá nhiều chi phí tính toán. Nó không phù hợp cho việc truyền dữ liệu trong các phiên dài.
