---
title: 'Vì sao cần dùng distributed lock?'
description: 'Khám phá những use case hàng đầu của distributed lock trong hệ phân tán.'
image: "https://assets.bytebytego.com/diagrams/0383-top-6-use-cases-of-distributed-lock.png"
createdAt: "2024-02-25"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "distributed systems"
  - "concurrency"
---

![](https://assets.bytebytego.com/diagrams/0383-top-6-use-cases-of-distributed-lock.png)

Distributed lock là một cơ chế đảm bảo loại trừ tương hỗ (mutual exclusion) trên toàn hệ phân tán.

## 6 use case hàng đầu của distributed lock

*   **Bầu leader (Leader Election)**

    Distributed lock có thể được dùng để đảm bảo chỉ một node trở thành leader tại một thời điểm.

*   **Lập lịch tác vụ**

    Trong một distributed task scheduler, distributed lock đảm bảo một tác vụ theo lịch chỉ được một worker node thực thi, tránh thực thi trùng lặp.

*   **Cấp phát tài nguyên**

    Khi quản lý những tài nguyên chia sẻ như file system, network socket hay thiết bị phần cứng, distributed lock đảm bảo chỉ một process truy cập tài nguyên đó tại một thời điểm.

*   **Phối hợp microservices**

    Khi nhiều microservice cần thực hiện các thao tác phối hợp, ví dụ cập nhật dữ liệu liên quan trong các database khác nhau, distributed lock đảm bảo những thao tác này được thực hiện có kiểm soát và đúng thứ tự.

*   **Quản lý tồn kho**

    Trên các nền tảng thương mại điện tử, distributed lock có thể quản lý việc cập nhật tồn kho để mức tồn kho luôn chính xác khi nhiều người dùng cùng lúc mua một mặt hàng.

*   **Quản lý session**

    Khi xử lý session người dùng trong môi trường phân tán, distributed lock có thể đảm bảo session chỉ bị một server sửa đổi tại một thời điểm, tránh tình trạng không nhất quán.
