---
title: 'Quản lý cấu hình trong hệ thống như thế nào?'
description: 'So sánh quản lý cấu hình truyền thống với Infrastructure as Code (IaC).'
image: "https://assets.bytebytego.com/diagrams/0056-how-we-manage-configuration.png"
createdAt: "2024-02-19"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - Infrastructure as Code
  - Configuration Management
---

![](https://assets.bytebytego.com/diagrams/0056-how-we-manage-configuration.png)

Sơ đồ cho thấy so sánh giữa quản lý cấu hình truyền thống và IaC (Infrastructure as Code).

## Quản lý cấu hình (Configuration Management)

Configuration Management được thiết kế để quản lý và cấp phát hạ tầng IT thông qua các quy trình có hệ thống và lặp lại được. Điều này rất quan trọng để đảm bảo hệ thống hoạt động như dự định.

Quản lý cấu hình truyền thống tập trung vào việc duy trì trạng thái mong muốn của các mục cấu hình của hệ thống, như máy chủ, thiết bị mạng và ứng dụng, sau khi chúng đã được cấp phát.

Nó thường bao gồm thiết lập thủ công ban đầu bởi DevOps. Thay đổi được quản lý bằng các lệnh từng bước.

## IaC là gì?

IaC, ngược lại, đại diện cho sự thay đổi trong cách hạ tầng được cấp phát và quản lý, coi việc thiết lập và thay đổi hạ tầng như các thực hành phát triển phần mềm.

IaC tự động hoá việc cấp phát hạ tầng, khởi động và quản lý hệ thống thông qua code. Nó thường dùng cách tiếp cận khai báo (declarative), nơi trạng thái mong muốn của hạ tầng được mô tả.

Các công cụ như Terraform, AWS CloudFormation, Chef và Puppet được dùng để định nghĩa hạ tầng trong các tệp code được quản lý phiên bản.

IaC là bước tiến hoá hướng tới tự động hoá, khả năng lặp lại và áp dụng thực hành phát triển phần mềm vào quản lý hạ tầng.
