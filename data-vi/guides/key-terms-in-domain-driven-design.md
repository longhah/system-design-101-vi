---
title: 'Những thuật ngữ then chốt trong Domain-Driven Design'
description: 'Hiểu các khái niệm then chốt của Domain-Driven Design để làm phần mềm tốt hơn.'
image: "https://assets.bytebytego.com/diagrams/0163-ddd.png"
createdAt: "2024-02-28"
draft: false
categories:
  - software-architecture
tags:
  - "Domain-Driven Design"
  - "Software Design"
---

Bạn đã nghe tới Domain-Driven Design (DDD), một phương pháp thiết kế phần mềm quan trọng, chưa?

![](https://assets.bytebytego.com/diagrams/0163-ddd.png)

DDD được giới thiệu trong cuốn sách kinh điển của Eric Evans, "Domain-Driven Design: Tackling Complexity in the Heart of Software". Cuốn sách trình bày một phương pháp luận để mô hình hóa một nghiệp vụ phức tạp. Sách có rất nhiều nội dung, nên tôi sẽ tóm tắt những điều cơ bản.

## Thành phần của các đối tượng miền (domain object):

*   **Entity:** một domain object có ID và vòng đời.

*   **Value Object:** một domain object không có ID. Nó được dùng để mô tả thuộc tính của Entity.

*   **Aggregate:** một tập hợp các Entity được ràng buộc với nhau bởi Aggregate Root (cũng là một entity). Đây là đơn vị lưu trữ.

## Vòng đời của domain object:

*   **Repository:** lưu trữ và tải Aggregate.

*   **Factory:** xử lý việc tạo ra Aggregate.

## Hành vi của domain object:

*   **Domain Service:** điều phối nhiều Aggregate.

*   **Domain Event:** mô tả điều gì đã xảy ra với Aggregate. Thông tin này được công bố công khai để những thành phần khác có thể tiêu thụ và tái dựng lại.
