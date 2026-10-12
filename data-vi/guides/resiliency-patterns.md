---
title: 'Các mẫu chịu lỗi'
description: 'Khám phá các mẫu thiết kế cloud để xây dựng hệ thống chịu lỗi.'
image: "https://assets.bytebytego.com/diagrams/0316-reliciency-patterns.jpg"
createdAt: "2024-02-08"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Resilience"
  - "Design Patterns"
---

Bạn có để ý rằng những sự cố lớn nhất thường do một thứ rất nhỏ gây ra không?

![](https://assets.bytebytego.com/diagrams/0316-reliciency-patterns.jpg)

Một lỗi nhỏ khởi đầu hiệu ứng quả cầu tuyết cứ lớn dần. Đột nhiên, mọi thứ đều sập.

Dưới đây là 8 mẫu thiết kế cloud để giảm thiệt hại do lỗi gây ra.

*   Timeout
*   Retry
*   Circuit breaker
*   Rate limiting
*   Load shedding
*   Bulkhead
*   Back pressure
*   Let it crash

Những mẫu này thường không được dùng riêng lẻ. Để áp dụng chúng hiệu quả, chúng ta cần hiểu vì sao cần chúng, chúng hoạt động thế nào và những hạn chế của chúng.
