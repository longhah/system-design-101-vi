---
title: 'Điều gì khiến AWS Lambda nhanh đến vậy?'
description: 'Khám phá những yếu tố then chốt đằng sau tốc độ ấn tượng của AWS Lambda.'
image: "https://assets.bytebytego.com/diagrams/0417-what-makes-aws-lambda-so-fast.png"
createdAt: "2024-02-06"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "AWS Lambda"
  - "Serverless"
---

![](https://assets.bytebytego.com/diagrams/0417-what-makes-aws-lambda-so-fast.png)

Có 4 trụ cột chính:

## Gọi hàm (Function Invocation)

AWS Lambda hỗ trợ gọi đồng bộ và bất đồng bộ.

Với gọi đồng bộ, bên gọi trực tiếp gọi hàm Lambda bằng AWS CLI, SDK hoặc các service khác.

Với gọi bất đồng bộ, bên gọi không chờ phản hồi của hàm. Yêu cầu được xác thực và một event được đặt vào SQS queue nội bộ. Các poller đọc message từ queue và gửi đi xử lý.

## Assignment Service

Assignment Service quản lý các môi trường thực thi.

Service này được viết bằng Rust để có hiệu năng cao và được chia thành nhiều partition với mô hình leader-follower để đảm bảo tính sẵn sàng cao.

Trạng thái của các môi trường thực thi được ghi vào một journal log bên ngoài.

## Firecracker MicroVM

Firecracker là một virtual machine manager nhẹ, được thiết kế để chạy các workload serverless như AWS Lambda và AWS Fargate.

Nó dùng Kernel-based virtual machine của Linux để tạo và quản lý các microVM khởi động nhanh, an toàn.

## Lưu trữ thành phần (Component Storage)

AWS Lambda cũng phải quản lý trạng thái gồm dữ liệu đầu vào và mã hàm.

Để làm việc này hiệu quả, nó dùng nhiều kỹ thuật:

*   Chunking để lưu container image hiệu quả hơn.
*   Dùng convergent encryption để bảo vệ dữ liệu chia sẻ. Việc này bao gồm thêm dữ liệu vào chunk để tính một hash mạnh mẽ hơn.
*   Tính năng SnapStart để giảm độ trễ cold start bằng cách khởi tạo trước môi trường thực thi
