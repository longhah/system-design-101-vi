---
title: 'Top 8 khái niệm Docker bạn nhất định phải biết'
description: 'Tìm hiểu các khái niệm Docker thiết yếu để triển khai ứng dụng hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0012-8-must-know-docker-concepts.png"
createdAt: "2024-03-03"
draft: false
categories:
  - devops-cicd
tags:
  - "Docker"
  - "Containers"
---

![](https://assets.bytebytego.com/diagrams/0012-8-must-know-docker-concepts.png)

## Dockerfile

Chứa các hướng dẫn để build một Docker image bằng cách chỉ định base image, dependencies và lệnh chạy.

## Docker Image

Một gói nhẹ, độc lập chứa mọi thứ (code, thư viện và dependencies) cần thiết để chạy ứng dụng của bạn. Image được build từ Dockerfile và có thể được đánh version.

## Docker Container

Một instance đang chạy của Docker image. Container được cô lập với nhau và với hệ điều hành host, mang lại môi trường an toàn và có thể tái lập để chạy ứng dụng.

## Docker Registry

Kho lưu trữ tập trung để lưu và phân phối Docker image. Ví dụ, Docker Hub là registry công khai mặc định nhưng bạn cũng có thể thiết lập registry riêng.

## Docker Volumes

Một cách để lưu trữ lâu dài dữ liệu do container tạo ra. Volume nằm ngoài hệ thống file của container và có thể được chia sẻ giữa nhiều container.

## Docker Compose

Công cụ để định nghĩa và chạy các ứng dụng Docker đa container, giúp quản lý toàn bộ stack dễ dàng.

## Docker Networks

Được dùng để cho phép giao tiếp giữa các container và hệ điều hành host. Network tuỳ chỉnh có thể cô lập container hoặc cho phép giao tiếp có chọn lọc.

## Docker CLI

Cách chính để tương tác với Docker, cung cấp các lệnh để build image, chạy container, quản lý volume và thực hiện các thao tác khác.
