---
title: 'Các mẫu MVC, MVP, MVVM, VIPER'
description: 'So sánh các mẫu kiến trúc MVC, MVP, MVVM và VIPER.'
image: "https://assets.bytebytego.com/diagrams/0143-client-arch-patterns.png"
createdAt: "2024-03-12"
draft: false
categories:
  - software-architecture
tags:
  - "architectural patterns"
  - "software design"
---

![Các mẫu MVC, MVP, MVVM, VIPER](https://assets.bytebytego.com/diagrams/0143-client-arch-patterns.png)

Điều gì phân biệt các mẫu kiến trúc MVC, MVP, MVVM, MVVM-C và VIPER với nhau?

Đây là những mẫu kiến trúc được dùng phổ biến nhất trong phát triển ứng dụng, dù trên nền tảng iOS hay Android. Các lập trình viên giới thiệu chúng để khắc phục những hạn chế của các mẫu trước đó. Vậy chúng khác nhau thế nào?

*   MVC, mẫu lâu đời nhất, đã có từ gần 50 năm trước

*   Mọi mẫu đều có một "view" (V) chịu trách nhiệm hiển thị nội dung và nhận input của người dùng

*   Hầu hết các mẫu đều có một "model" (M) để quản lý dữ liệu nghiệp vụ

*   "Controller", "presenter" và "view-model" là những thành phần phiên dịch trung gian giữa view và model ("entity" trong mẫu VIPER)

*   Những thành phần phiên dịch này có thể khá phức tạp để viết, nên nhiều mẫu khác nhau đã được đề xuất để giúp chúng dễ bảo trì hơn
