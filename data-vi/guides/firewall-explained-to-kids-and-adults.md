---
title: 'Giải thích Firewall cho trẻ em và người lớn'
description: 'Tìm hiểu về firewall: bảo mật mạng, các loại và cách chúng bảo vệ ta.'
image: "https://assets.bytebytego.com/diagrams/0191-firewall.jpeg"
createdAt: "2024-02-16"
draft: false
categories:
  - security
tags:
  - "Network Security"
  - "Firewall"
---

![](https://assets.bytebytego.com/diagrams/0191-firewall.jpeg)

Firewall (tường lửa) là hệ thống bảo mật mạng kiểm soát và lọc lưu lượng mạng, đóng vai trò người canh gác giữa mạng riêng và Internet công cộng.

Chúng có hai nhóm lớn:

*   Dựa trên phần mềm: cài đặt trên từng thiết bị để bảo vệ

*   Dựa trên phần cứng: thiết bị độc lập bảo vệ cả một mạng.

Firewall có nhiều loại, mỗi loại thiết kế cho nhu cầu bảo mật cụ thể:

### Packet Filtering Firewall

Kiểm tra các gói dữ liệu, chấp nhận hoặc từ chối dựa trên nguồn, đích hoặc giao thức.

### Circuit-level Gateway

Giám sát bắt tay TCP giữa các gói để xác định tính hợp lệ của phiên.

### Application-level Gateway (Proxy Firewall)

Lọc lưu lượng đến giữa mạng của bạn và nguồn lưu lượng, tạo lớp chắn bảo vệ trước các mạng không đáng tin.

### Stateful Inspection Firewall

Theo dõi các kết nối đang hoạt động để quyết định gói nào được phép, phân tích trong ngữ cảnh vị trí của chúng trong luồng dữ liệu.

### Next-Generation Firewall (NGFW)

Firewall nâng cao tích hợp các phương pháp truyền thống với các chức năng như hệ thống ngăn chặn xâm nhập, phân tích gói sâu và nhận diện ứng dụng.
