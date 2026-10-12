---
title: 'Vì sao Nginx phổ biến đến vậy?'
description: 'Khám phá những lý do đằng sau sự phổ biến và mức độ sử dụng rộng rãi của Nginx.'
image: "https://assets.bytebytego.com/diagrams/0423-why-is-nginx-so-popular.png"
createdAt: "2024-03-13"
draft: false
categories:
  - devops-cicd
tags:
  - "Nginx"
  - "Web Servers"
---

![](https://assets.bytebytego.com/diagrams/0423-why-is-nginx-so-popular.png)

Nginx là một web server và reverse proxy hiệu năng cao.

Nó tuân theo mô hình process master-worker, góp phần mang lại tính ổn định, khả năng mở rộng và hiệu quả sử dụng tài nguyên.

Process master chịu trách nhiệm đọc cấu hình và quản lý các worker process. Worker process xử lý các kết nối đến bằng mô hình I/O bất đồng bộ hướng sự kiện (event-driven non-blocking I/O).

Nhờ kiến trúc này, Nginx vượt trội trong việc hỗ trợ nhiều tính năng như:

*   **Web server hiệu năng cao**
*   **Reverse proxy và load balancing**
*   **Content cache**
*   **SSL Termination**
