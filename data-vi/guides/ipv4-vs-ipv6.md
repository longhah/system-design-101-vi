---
title: 'IPv4 vs. IPv6: Những khác biệt'
description: 'Khám phá những khác biệt chính giữa giao thức IPv4 và IPv6.'
image: "https://assets.bytebytego.com/diagrams/0236-ipv4-vs-ipv6.png"
createdAt: "2024-03-06"
draft: false
categories:
  - computer-fundamentals
tags:
  - "Networking"
  - "Protocols"
---

![](https://assets.bytebytego.com/diagrams/0236-ipv4-vs-ipv6.png)

Việc chuyển dịch từ Internet Protocol version 4 (IPv4) sang Internet Protocol version 6 (IPv6) chủ yếu xuất phát từ nhu cầu có thêm địa chỉ internet, cùng với mong muốn tinh gọn một số khía cạnh trong quản lý mạng.

## Định dạng và độ dài

IPv4 dùng định dạng địa chỉ 32-bit, thường được hiển thị dưới dạng bốn số thập phân ngăn cách bởi dấu chấm (ví dụ: 192.168.0.12). Định dạng 32-bit cho phép khoảng 4,3 tỷ địa chỉ duy nhất, con số đang nhanh chóng trở nên không đủ do sự bùng nổ của các thiết bị kết nối internet.

Ngược lại, IPv6 dùng định dạng địa chỉ 128-bit, biểu diễn bằng tám nhóm gồm bốn chữ số thập lục phân ngăn cách bởi dấu hai chấm (ví dụ: 50B3:F200:0211:AB00:0123:4321:6571:B000). Việc mở rộng này cho phép số lượng địa chỉ nhiều hơn hẳn, đảm bảo sự phát triển của internet có thể tiếp diễn không ngừng.

## Header

Header của IPv4 phức tạp hơn và bao gồm các trường như độ dài header, loại dịch vụ, tổng độ dài, định danh, cờ (flags), độ lệch phân mảnh (fragment offset), thời gian sống (TTL), giao thức, checksum của header, địa chỉ IP nguồn và đích, cùng các tùy chọn.

Header của IPv6 được thiết kế đơn giản và hiệu quả hơn. Kích thước header cố định là 40 byte và những trường ít dùng được đưa vào các extension header tùy chọn. Các trường chính gồm version, traffic class, flow label, độ dài payload, next header, hop limit và địa chỉ nguồn, đích. Việc đơn giản hóa này giúp cải thiện tốc độ xử lý gói tin.

## Chuyển đổi giữa IPv4 và IPv6

Khi internet chuyển dịch từ IPv4 sang IPv6, các cơ chế cho phép hai giao thức này cùng tồn tại trở nên thiết yếu:

*   **Dual Stack:** Kỹ thuật này chạy đồng thời IPv4 và IPv6 trên cùng các thiết bị mạng. Nó cho phép giao tiếp liền mạch ở cả hai giao thức, tùy theo tính khả dụng và khả năng tương thích của địa chỉ đích. Dual stack được xem là một trong những cách tiếp cận tốt nhất để chuyển đổi mượt mà từ IPv4 sang IPv6.
