---
title: 'Bảng tóm tắt bức tranh Infrastructure as Code'
description: 'Hướng dẫn tham khảo nhanh về bức tranh Infrastructure as Code.'
image: "https://assets.bytebytego.com/diagrams/0063-a-cheatsheet-on-infrastructure-as-code-landscape.png"
createdAt: "2024-02-18"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Infrastructure as Code"
  - "DevOps"
---

![](https://assets.bytebytego.com/diagrams/0063-a-cheatsheet-on-infrastructure-as-code-landscape.png)

Việc cấp phát hạ tầng có khả năng mở rộng mang lại nhiều lợi ích về tính sẵn sàng, khả năng mở rộng, khả năng lặp lại và hiệu quả chi phí.

Nhưng làm thế nào để đạt được điều đó?

Cấp phát hạ tầng bằng code là chìa khoá để quản lý hạ tầng có khả năng mở rộng.

Có nhiều chiến lược giúp ích:

*   Container hoá là một trong những chiến lược đầu tiên để triển khai ứng dụng dựa trên code. Docker là một trong những cách phổ biến nhất để container hoá ứng dụng.

*   Tiếp theo, điều phối container (container orchestration) trở nên cần thiết khi xử lý nhiều container trong một ứng dụng. Đây là lúc các công cụ điều phối container như Kubernetes trở nên quan trọng.

*   IaC coi việc cấp phát và cấu hình hạ tầng như code, cho phép lập trình viên định nghĩa hạ tầng ứng dụng trong các tệp có thể quản lý phiên bản, kiểm thử và tái sử dụng. Có thể dùng các công cụ phổ biến như Terraform, AWS CloudFormation và Ansible. Ansible thiên về công cụ cấu hình hơn.

*   GitOps tận dụng quy trình Git kết hợp với CI/CD để tự động hoá việc cập nhật hạ tầng và cấu hình.
