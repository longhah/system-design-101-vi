---
title: 'Netflix thực sự dùng Java như thế nào'
description: 'Khám phá việc Netflix sử dụng Java rộng rãi trong kiến trúc microservices.'
image: 'https://assets.bytebytego.com/diagrams/0102-how-netflix-really-uses-java.png'
createdAt: '2024-03-04'
draft: false
categories:
  - real-world-case-studies
tags:
  - Java
  - Microservices
---

![](https://assets.bytebytego.com/diagrams/0102-how-netflix-really-uses-java.png)

Netflix chủ yếu là một "xưởng" Java.

Mọi ứng dụng backend (bao gồm ứng dụng nội bộ, streaming và sản xuất phim) tại Netflix đều là ứng dụng Java.

Tuy nhiên, stack Java không cố định mà đã trải qua nhiều lần lặp qua các năm.

Sau đây là chi tiết các lần lặp đó:

*   **API Gateway**

    Netflix theo kiến trúc microservices. Mọi phần chức năng và dữ liệu đều thuộc sở hữu của một microservice xây bằng Java (ban đầu là phiên bản 8).

*   **BFF với Groovy & RxJava**

    Việc dùng một gateway duy nhất cho nhiều client là vấn đề với Netflix vì mỗi client (như TV, ứng dụng di động hay trình duyệt web) có những khác biệt nhỏ.

    Để xử lý việc này, Netflix dùng mẫu Backend-for-Frontend (BFF). Zuul được chuyển sang vai trò proxy.

*   **GraphQL Federation**

    Cách tiếp cận với Groovy và RxJava đòi hỏi nhiều công sức hơn từ các lập trình viên UI trong việc tạo script Groovy. Ngoài ra, lập trình phản ứng (reactive programming) nói chung là khó.
