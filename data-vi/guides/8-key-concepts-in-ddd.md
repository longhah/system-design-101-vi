---
title: '8 khái niệm chính trong Domain-Driven Design'
description: 'Khám phá 8 khái niệm chính trong Domain-Driven Design để xây dựng phần mềm tốt hơn.'
image: "https://assets.bytebytego.com/diagrams/0011-8-key-concepts-in-ddd.png"
createdAt: "2024-03-06"
draft: false
categories:
  - software-architecture
tags:
  - DDD
  - Software Design
---

![](https://assets.bytebytego.com/diagrams/0011-8-key-concepts-in-ddd.png)

Domain-driven design chủ trương dẫn dắt thiết kế phần mềm thông qua mô hình hoá miền nghiệp vụ (domain modeling).

Ngôn ngữ chung (unified language) là một trong những khái niệm then chốt của domain-driven design. Mô hình miền là cầu nối giữa các miền nghiệp vụ.

## Domain Driven Design

Domain-driven design chủ trương dẫn dắt thiết kế phần mềm thông qua mô hình hoá miền nghiệp vụ.

Ngôn ngữ chung là một trong những khái niệm then chốt của domain-driven design. Mô hình miền là cầu nối giữa các miền nghiệp vụ.

## Business Entities (Thực thể nghiệp vụ)

Việc dùng mô hình có thể giúp diễn đạt các khái niệm và kiến thức nghiệp vụ, cũng như định hướng việc phát triển phần mềm tiếp theo, như cơ sở dữ liệu, API, v.v.

## Model Boundaries (Ranh giới mô hình)

Các ranh giới lỏng giữa các tập mô hình miền được dùng để mô hình hoá mối tương quan nghiệp vụ.

## Aggregation (Tập hợp)

Aggregate là một cụm các đối tượng liên quan (entity và value object) được xử lý như một đơn vị duy nhất khi thay đổi dữ liệu.

## Entities và Value Objects

Ngoài aggregate root và entity, còn có một số mô hình trông như dùng một lần: chúng không có ID riêng để định danh, mà là một phần của entity nào đó, biểu diễn một tập hợp vài trường.

## Operational Modeling (Mô hình hoá thao tác)

Trong domain-driven design, để thao tác trên các mô hình này, có một số đối tượng đóng vai trò "toán tử" (operator).

## Phân tầng kiến trúc

Để tổ chức tốt các đối tượng trong dự án, ta cần đơn giản hoá độ phức tạp của các dự án lớn bằng cách phân tầng chúng như mạng máy tính.

## Xây dựng mô hình miền

Nhiều phương pháp đã được phát minh để trích xuất mô hình miền từ kiến thức nghiệp vụ.
