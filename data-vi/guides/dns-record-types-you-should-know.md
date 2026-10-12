---
title: 'Các loại bản ghi DNS bạn nên biết'
description: 'Tìm hiểu các loại bản ghi DNS phổ biến và quan trọng nhất.'
image: "https://assets.bytebytego.com/diagrams/0175-dns-record-types-you-should-know.png"
createdAt: "2024-03-09"
draft: false
categories:
  - computer-fundamentals
tags:
  - "DNS"
  - "Networking"
---

![](https://assets.bytebytego.com/diagrams/0175-dns-record-types-you-should-know.png)

Đây là 8 loại bản ghi DNS được dùng phổ biến nhất.

## Bản ghi A (Address)

Ánh xạ tên miền tới địa chỉ IPv4. Đây là một trong những bản ghi thiết yếu nhất để chuyển tên miền dễ đọc thành địa chỉ IP.

## Bản ghi CNAME (Canonical Name)

Dùng để đặt bí danh cho một tên miền trỏ đến tên miền khác. Thường dùng cho subdomain, trỏ chúng về tên miền chính trong khi giữ ẩn tên miền thực.

## Bản ghi AAAA

Giống bản ghi A nhưng ánh xạ tên miền tới địa chỉ IPv6. Chúng được dùng cho website và dịch vụ hỗ trợ giao thức IPv6.

## Bản ghi PTR

Cung cấp tra cứu DNS ngược, ánh xạ địa chỉ IP trở lại tên miền. Thường dùng để xác minh tính xác thực của máy chủ.

## Bản ghi MX

Điều hướng lưu lượng email đến đúng mail server.

## Bản ghi NS (Name Server)

Chỉ định các DNS server có thẩm quyền cho tên miền. Các bản ghi này giúp điều hướng truy vấn đến đúng DNS server để tra cứu tiếp.

## Bản ghi SRV (Service)

Bản ghi SRV chỉ định host và port cho các dịch vụ cụ thể như VoIP. Chúng được dùng kết hợp với bản ghi A.

## Bản ghi TXT (Text)

Cho phép quản trị viên thêm văn bản dễ đọc vào bản ghi DNS. Dùng để chứa các bản ghi xác minh, như SPF, cho bảo mật email.
