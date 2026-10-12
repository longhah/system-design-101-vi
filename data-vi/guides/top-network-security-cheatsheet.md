---
title: 'Cheatsheet bảo mật mạng'
description: 'Hướng dẫn ngắn gọn về các mối đe dọa bảo mật mạng theo từng tầng OSI.'
image: "https://assets.bytebytego.com/diagrams/0049-top-network-security-cheatsheet.png"
createdAt: "2024-03-11"
draft: false
categories:
  - security
tags:
  - "Network Security"
  - "Cybersecurity"
---

Sơ đồ dưới đây thể hiện một số cuộc tấn công mạng có thể xảy ra ở 7 tầng của mô hình OSI.

![](https://assets.bytebytego.com/diagrams/0049-top-network-security-cheatsheet.png)

## Tầng ứng dụng (Application Layer)

*   Pushing
*   Tiêm malware
*   Tấn công DDoS

## Tầng trình bày (Presentation Layer)

*   Lỗ hổng mã hoá/giải mã
*   Tấn công format string
*   Tiêm mã độc

## Tầng phiên (Session Layer)

*   Chiếm đoạt session
*   Tấn công session fixation
*   Tấn công brute force

## Tầng giao vận (Transport Layer)

*   Tấn công man-in-the-middle
*   SYN/ACK flood

## Tầng mạng (Network Layer)

*   Giả mạo IP
*   Thao túng bảng định tuyến
*   Tấn công DDoS

## Tầng liên kết dữ liệu (Data Link Layer)

*   Giả mạo địa chỉ MAC
*   Giả mạo ARP
*   VLAN hopping

## Tầng vật lý (Physical Layer)

*   Nghe lén đường truyền
*   Can thiệp vật lý
*   Nhiễu điện từ
