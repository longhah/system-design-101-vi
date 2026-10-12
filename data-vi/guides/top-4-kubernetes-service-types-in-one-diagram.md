---
title: 'Top 4 loại Kubernetes Service'
description: 'Khám phá top 4 loại Kubernetes service với sơ đồ hữu ích.'
image: "https://assets.bytebytego.com/diagrams/0005-4-k8s-service-types.png"
createdAt: "2024-02-24"
draft: false
categories:
  - devops-cicd
tags:
  - Kubernetes
  - Networking
---

![](https://assets.bytebytego.com/diagrams/0005-4-k8s-service-types.png)

Sơ đồ dưới đây cho thấy 4 cách expose một Service.

Trong Kubernetes, Service là một phương thức để expose một ứng dụng mạng trong cluster. Chúng ta dùng Service để đưa tập Pod đó lên mạng để người dùng có thể tương tác với nó.

Có 4 loại Kubernetes service: ClusterIP, NodePort, LoadBalancer và ExternalName. Thuộc tính "type" trong specification của Service quyết định cách service được expose ra mạng.

## Các loại Kubernetes Service

*   **ClusterIP**

    ClusterIP là loại service mặc định và phổ biến nhất. Kubernetes sẽ gán một địa chỉ IP nội bộ cluster cho service ClusterIP. Điều này khiến service chỉ có thể truy cập được trong cluster.

*   **NodePort**

    Cách này expose service ra ngoài cluster bằng cách thêm một cổng toàn cluster lên trên ClusterIP. Chúng ta có thể gọi service qua NodeIP:NodePort.

*   **LoadBalancer**

    Cách này expose Service ra bên ngoài bằng load balancer của nhà cung cấp cloud.

*   **ExternalName**

    Cách này ánh xạ một Service đến một tên miền. Nó thường được dùng để tạo một service trong Kubernetes đại diện cho một database bên ngoài.
