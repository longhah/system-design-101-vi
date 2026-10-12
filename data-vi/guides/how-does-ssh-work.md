---
title: 'SSH hoạt động thế nào?'
description: 'Khám phá cách vận hành bên trong của SSH, một giao thức mạng an toàn.'
image: "https://assets.bytebytego.com/diagrams/0224-how-does-ssh-work.png"
createdAt: "2024-03-05"
draft: false
categories:
  - security
tags:
  - "SSH"
  - "Security"
---

![](https://assets.bytebytego.com/diagrams/0224-how-does-ssh-work.png)

SSH (Secure Shell) là giao thức mạng dùng để kết nối an toàn đến các máy từ xa qua một mạng không an toàn. Nó mã hoá kết nối và cung cấp nhiều cơ chế xác thực và truyền dữ liệu.

SSH có hai phiên bản: SSH-1 và SSH-2. SSH-2 được chuẩn hoá bởi IETF.

Nó có ba tầng chính: Transport Layer, Authentication Layer và Connection Layer.

## Transport Layer

Transport Layer cung cấp mã hoá, tính toàn vẹn và bảo vệ dữ liệu để đảm bảo giao tiếp an toàn giữa client và server.

## Authentication Layer

Authentication Layer xác minh danh tính của client để đảm bảo chỉ người dùng được uỷ quyền mới truy cập được server.

## Connection Layer

Connection Layer ghép kênh giao tiếp đã mã hoá và xác thực thành nhiều kênh logic.
