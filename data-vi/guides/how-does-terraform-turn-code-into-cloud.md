---
title: 'Terraform biến Code thành Cloud như thế nào?'
description: 'Khám phá cách Terraform biến code thành hạ tầng đám mây.'
image: "https://assets.bytebytego.com/diagrams/0225-how-terraform-creates-infra-at-scale.png"
createdAt: "2024-03-08"
draft: false
categories:
  - devops-cicd
tags:
  - "Terraform"
  - "Infrastructure as Code"
---

![](https://assets.bytebytego.com/diagrams/0225-how-terraform-creates-infra-at-scale.png)

Quy trình làm việc với Terraform có nhiều giai đoạn:

## Viết hạ tầng dưới dạng code

*   Định nghĩa resource, provider và cấu hình trong các file cấu hình Terraform.

*   Dùng biến, module và function để code có thể tái sử dụng và dễ bảo trì.

*   Tích hợp với registry cộng đồng của Terraform để dùng các module sẵn có.

## Terraform Plan

Xem trước các thay đổi Terraform sẽ thực hiện với hạ tầng bằng cách chạy "terraform plan". Nó có thể được kích hoạt như một phần của pipeline CI/CD.

Terraform so sánh trạng thái mong muốn được định nghĩa trong file cấu hình với trạng thái hiện tại trong state file.

## Terraform Apply

Chạy "terraform apply" để tạo, cập nhật hoặc xoá resource dựa trên plan.

Terraform thực hiện các lời gọi API đến các provider được chỉ định (AWS, Azure, GCP, Kubernetes, v.v.) để cấp phát resource.

State file được cập nhật để phản ánh trạng thái mới của hạ tầng.

## Hạ tầng sẵn sàng

State file của Terraform đóng vai trò nguồn sự thật duy nhất cho trạng thái hiện tại của hạ tầng.

State file hỗ trợ kiểm soát phiên bản và cộng tác giữa các thành viên trong nhóm cho những thay đổi sau này.
