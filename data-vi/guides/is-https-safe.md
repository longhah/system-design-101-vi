---
title: 'HTTPS có an toàn không?'
description: 'Khám phá bảo mật HTTPS, các lỗ hổng và cách công cụ bắt gói tin.'
image: "https://assets.bytebytego.com/diagrams/0238-is-https-reliable.png"
createdAt: "2024-03-02"
draft: false
categories:
  - security
tags:
  - "HTTPS"
  - "Security"
---

![](https://assets.bytebytego.com/diagrams/0238-is-https-reliable.png)

Nếu HTTPS an toàn, vậy làm sao các công cụ như Fiddler có thể bắt được gói tin mạng gửi qua HTTPS?

Sơ đồ dưới đây mô tả một kịch bản trong đó một trung gian độc hại chiếm đoạt các gói tin.

Điều kiện tiên quyết: chứng chỉ gốc (root certificate) của server trung gian có mặt trong trust-store.

## Các gói tin bị chiếm đoạt như thế nào

**Bước 1** - Client yêu cầu thiết lập kết nối TCP với server. Request bị định tuyến một cách độc hại tới server trung gian thay vì server backend thật. Sau đó, một kết nối TCP được thiết lập giữa client và server trung gian.

**Bước 2** - Server trung gian thiết lập kết nối TCP với server thật.

**Bước 3** - Server trung gian gửi chứng chỉ SSL cho client. Chứng chỉ chứa public key, hostname, ngày hết hạn, v.v. Client kiểm tra chứng chỉ này.

**Bước 4** - Server hợp lệ gửi chứng chỉ của nó cho server trung gian. Server trung gian kiểm tra chứng chỉ này.

**Bước 5** - Client sinh một session key và mã hóa nó bằng public key của server trung gian. Server trung gian nhận session key đã mã hóa và giải mã bằng private key.

**Bước 6** - Server trung gian mã hóa session key bằng public key của server thật rồi gửi tới đó. Server hợp lệ giải mã session key bằng private key.

**Bước 7 và 8** - Giờ đây client và server có thể giao tiếp bằng session key (mã hóa đối xứng). Dữ liệu mã hóa được truyền trong một kênh hai chiều an toàn. Server trung gian luôn có thể giải mã dữ liệu.
