---
title: 'Kubernetes (k8s) là gì?'
description: 'Tìm hiểu về Kubernetes, hệ thống điều phối container cho triển khai.'
image: "https://assets.bytebytego.com/diagrams/0245-k8s.png"
createdAt: "2024-03-14"
draft: false
categories:
  - devops-cicd
tags:
  - "Kubernetes"
  - "Containers"
---

[![k8s](https://assets.bytebytego.com/diagrams/0245-k8s.png)](https://assets.bytebytego.com/diagrams/0245-k8s.png)

k8s là một hệ thống điều phối container. Nó được dùng để triển khai và quản lý container. Thiết kế của nó chịu ảnh hưởng lớn từ hệ thống nội bộ của Google là Borg.

Một cluster k8s gồm một tập máy worker, gọi là node, chạy các ứng dụng đã container hoá. Mọi cluster đều có ít nhất một worker node. \[1]

Các worker node host những Pod, là thành phần của khối lượng công việc ứng dụng. Control plane quản lý các worker node và các Pod trong cluster. Trong môi trường production, control plane thường chạy trên nhiều máy và một cluster thường chạy nhiều node, mang lại khả năng chịu lỗi và tính sẵn sàng cao. \[1]

## Các thành phần của Control Plane

*   **API Server**

    API server giao tiếp với mọi thành phần trong cluster k8s. Mọi thao tác trên pod đều được thực thi thông qua việc giao tiếp với API server.

*   **Scheduler**

    Scheduler theo dõi khối lượng công việc trên các pod và gán tải cho những pod mới được tạo.

*   **Controller Manager**

    Controller manager chạy các controller, bao gồm Node Controller, Job Controller, EndpointSlice Controller và ServiceAccount Controller.

*   **etcd**

    etcd là một key-value store được dùng làm nơi lưu trữ nền tảng cho toàn bộ dữ liệu của cluster Kubernetes.

## Các Node

*   **Pods**

    Pod là một nhóm container và là đơn vị nhỏ nhất mà k8s quản lý. Pod có một địa chỉ IP duy nhất áp dụng cho mọi container bên trong pod.

*   **Kubelet**

    Một agent chạy trên mỗi node trong cluster. Nó đảm bảo các container đang chạy trong một Pod. \[1]

*   **Kube Proxy**

    kube-proxy là một network proxy chạy trên mỗi node trong cluster của bạn. Nó định tuyến lưu lượng đi vào một node từ service. Nó chuyển tiếp yêu cầu xử lý tới đúng container.
