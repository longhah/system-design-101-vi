---
title: 'Top 10 mẫu thiết kế Kubernetes'
description: 'Khám phá top 10 mẫu thiết kế Kubernetes với giải thích chi tiết.'
image: "https://assets.bytebytego.com/diagrams/0372-top-10-k8s-design-patterns.png"
createdAt: "2024-02-19"
draft: false
categories:
  - devops-cicd
tags:
  - "Kubernetes"
  - "Design Patterns"
---

![](https://assets.bytebytego.com/diagrams/0372-top-10-k8s-design-patterns.png)

## Các mẫu nền tảng

Những mẫu này là nguyên tắc cơ bản để ứng dụng có thể được tự động hoá trên k8s, bất kể bản chất của ứng dụng.

*   **Mẫu Health Probe**

    Mẫu này yêu cầu mỗi container phải triển khai các API có thể quan sát được để nền tảng quản lý ứng dụng.

*   **Mẫu Predictable Demands**

    Mẫu này yêu cầu chúng ta nên khai báo yêu cầu của ứng dụng và các phụ thuộc lúc runtime. Mỗi container nên khai báo profile tài nguyên của nó.

*   **Mẫu Automated Placement**

    Mẫu này mô tả các nguyên tắc trong thuật toán lập lịch của Kubernetes.

## Các mẫu cấu trúc

Những mẫu này tập trung vào việc cấu trúc và tổ chức các container trong một Pod.

*   **Mẫu Init Container**

    Mẫu này có vòng đời riêng cho các tác vụ liên quan đến khởi tạo.

*   **Mẫu Sidecar**

    Mẫu này mở rộng chức năng của một container mà không thay đổi nó.

## Các mẫu hành vi

Những mẫu này mô tả việc quản lý vòng đời của một Pod. Tuỳ theo loại workload, nó có thể chạy như một service hoặc một batch job.

*   **Mẫu Batch Job**

    Mẫu này được dùng để quản lý các đơn vị công việc nguyên tử, tách biệt.

*   **Mẫu Stateful Service**

    Mẫu này tạo ra các ứng dụng stateful phân tán.

*   **Mẫu Service Discovery**

    Mẫu này mô tả cách client khám phá các service.

## Các mẫu cấp cao hơn

Những mẫu này tập trung vào quản lý ứng dụng ở cấp cao hơn.

*   **Mẫu Controller**

    Mẫu này giám sát trạng thái hiện tại và đồng bộ với trạng thái đích đã khai báo.

*   **Mẫu Operator**

    Mẫu này định nghĩa kiến thức vận hành dưới dạng thuật toán và tự động hoá.
