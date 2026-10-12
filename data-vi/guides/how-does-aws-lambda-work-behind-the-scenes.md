---
title: 'AWS Lambda hoạt động thế nào ở hậu trường'
description: 'Khám phá cách AWS Lambda vận hành bên trong và kiến trúc serverless của nó.'
image: "https://assets.bytebytego.com/diagrams/0249-lambda.jpg"
createdAt: "2024-01-26"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "AWS Lambda"
  - "Serverless"
---

![](https://assets.bytebytego.com/diagrams/0249-lambda.jpg)

**Serverless** là một trong những chủ đề nóng nhất của dịch vụ đám mây. Vậy AWS **Lambda** hoạt động thế nào ở hậu trường?

Lambda là dịch vụ điện toán **serverless** do Amazon Web Services (AWS) cung cấp, chạy các function để phản hồi sự kiện.

## Firecracker MicroVM

Firecracker là engine vận hành toàn bộ các Lambda function. Đây là công nghệ ảo hoá được phát triển tại Amazon và viết bằng Rust.

Sơ đồ dưới đây minh hoạ mô hình cô lập cho AWS Lambda Workers.

Lambda function chạy trong một sandbox, cung cấp một userland Linux tối giản cùng một số thư viện và tiện ích phổ biến. Sandbox tạo môi trường thực thi (worker) trên các instance EC2.

Vậy lambda được khởi tạo và gọi như thế nào? Có hai cách.

## Thực thi đồng bộ

*   Bước 1: "Worker Manager giao tiếp với Placement Service, dịch vụ chịu trách nhiệm đặt workload vào một vị trí cho host đã cho (nó cấp phát sandbox) rồi trả kết quả về cho Worker Manager".

*   Bước 2: "Worker Manager sau đó có thể gọi *Init* để khởi tạo function sẵn sàng thực thi bằng cách tải package Lambda từ S3 và thiết lập Lambda runtime".

*   Bước 3: Frontend Worker giờ có thể gọi *Invoke*.

## Thực thi bất đồng bộ

*   Bước 1: Application Load Balancer chuyển tiếp lời gọi đến một Frontend khả dụng, nơi đưa sự kiện vào một queue nội bộ (SQS).

*   Bước 2: "Một tập các poller được gán cho queue nội bộ này, chịu trách nhiệm polling nó và chuyển sự kiện đến Frontend một cách đồng bộ. Sau khi sự kiện được đưa vào Frontend, nó tuân theo mô hình gọi đồng bộ đã trình bày ở trên".
