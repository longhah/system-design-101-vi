---
title: 'Docker hoạt động thế nào?'
description: 'Khám phá cách Docker vận hành bên trong: kiến trúc và các thành phần chính.'
image: "https://assets.bytebytego.com/diagrams/0414-how-does-docker-work.png"
createdAt: "2024-03-15"
draft: false
categories:
  - devops-cicd
tags:
  - "Docker"
  - "Containers"
---

![](https://assets.bytebytego.com/diagrams/0414-how-does-docker-work.png)

Sơ đồ dưới đây cho thấy kiến trúc của Docker và cách nó hoạt động khi ta chạy "docker build", "docker pull" và "docker run".

Kiến trúc Docker có 3 thành phần:

*   **Docker client**

    Docker client giao tiếp với Docker daemon.

*   **Docker host**

    Docker daemon lắng nghe các request Docker API và quản lý các đối tượng Docker như image, container, network và volume.

*   **Docker registry**

    Docker registry lưu trữ Docker image. Docker Hub là registry công khai mà ai cũng có thể dùng.

Lấy lệnh "docker run" làm ví dụ.

*   Docker pull image từ registry.
*   Docker tạo một container mới.
*   Docker cấp phát filesystem đọc-ghi cho container.
*   Docker tạo network interface để kết nối container với network mặc định.
*   Docker khởi động container.
