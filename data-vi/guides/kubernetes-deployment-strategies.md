---
title: 'Các chiến lược triển khai trên Kubernetes'
description: 'Khám phá các chiến lược triển khai Kubernetes để cập nhật ứng dụng liền mạch.'
image: "https://assets.bytebytego.com/diagrams/0247-kubernates-deployment-strategy.jpeg"
createdAt: "2024-03-07"
draft: false
categories:
  - devops-cicd
tags:
  - "Kubernetes"
  - "Deployment"
---

![Các chiến lược triển khai trên Kubernetes](https://assets.bytebytego.com/diagrams/0247-kubernates-deployment-strategy.jpeg)

Mỗi chiến lược mang đến một cách tiếp cận riêng để quản lý việc cập nhật.

## Recreate

Toàn bộ instance hiện có bị dừng cùng lúc, và các instance mới với phiên bản cập nhật được tạo ra.

*   Thời gian chết: Có
*   Trường hợp sử dụng: Ứng dụng không quan trọng hoặc trong giai đoạn phát triển ban đầu

## Rolling Update

Các instance của ứng dụng được cập nhật lần lượt từng cái một, đảm bảo tính sẵn sàng cao trong suốt quá trình.

*   Thời gian chết: Không
*   Trường hợp sử dụng: Các bản phát hành định kỳ

## Shadow

Một bản sao của lưu lượng đang chạy thật được chuyển hướng tới phiên bản mới để kiểm thử mà không ảnh hưởng đến người dùng production.

Đây là chiến lược triển khai phức tạp nhất, liên quan tới việc thiết lập các mock service để tương tác với phiên bản triển khai mới.

*   Thời gian chết: Không
*   Trường hợp sử dụng: Kiểm chứng hiệu năng và hành vi của phiên bản mới trong môi trường thật

## Canary

Phiên bản mới được phát hành cho một tập con người dùng hoặc server để kiểm thử trước khi triển khai rộng rãi.

*   Thời gian chết: Không
*   Trường hợp sử dụng: Kiểm chứng tác động trên một tập con người dùng

## Blue-Green

*   Duy trì hai môi trường giống hệt nhau: một môi trường chạy phiên bản hiện tại (blue) và môi trường kia chạy phiên bản cập nhật (green).
*   Lưu lượng bắt đầu ở blue, sau đó chuyển sang môi trường green đã chuẩn bị sẵn cho phiên bản cập nhật.

*   Thời gian chết: Không
*   Trường hợp sử dụng: Những bản cập nhật có rủi ro cao

## A/B Testing

Nhiều phiên bản được kiểm thử đồng thời trên các nhóm người dùng khác nhau để so sánh hiệu năng hoặc trải nghiệm người dùng.

*   Thời gian chết: Không áp dụng trực tiếp
*   Trường hợp sử dụng: Tối ưu trải nghiệm người dùng
