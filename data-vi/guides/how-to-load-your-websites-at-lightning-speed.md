---
title: 'Tối ưu hiệu năng frontend'
description: 'Tăng tốc website của bạn với những mẹo tối ưu frontend sau.'
image: "https://assets.bytebytego.com/diagrams/0198-frontend-performance-cheatsheet.png"
createdAt: "2024-03-10"
draft: false
categories:
  - caching-performance
tags:
  - "frontend"
  - "performance"
---

![](https://assets.bytebytego.com/diagrams/0198-frontend-performance-cheatsheet.png)

Hãy xem 8 mẹo sau để cải thiện hiệu năng frontend:

* **Compression** Nén file và giảm kích thước dữ liệu trước khi truyền để giảm tải cho mạng.

* **Selective Rendering/Windowing** Chỉ hiển thị những phần tử đang nhìn thấy để tối ưu hiệu năng render. Ví dụ, với một danh sách động, chỉ render những item đang hiển thị.

* **Modular Architecture with Code Splitting** Chia bundle của ứng dụng lớn thành nhiều bundle nhỏ hơn để tải hiệu quả hơn.

* **Priority-Based Loading** Ưu tiên các tài nguyên thiết yếu và nội dung hiển thị ngay (above-the-fold) để có trải nghiệm người dùng tốt hơn.

* **Pre-loading** Tải trước tài nguyên trước khi chúng được yêu cầu để cải thiện tốc độ tải.

* **Tree Shaking or Dead Code Removal** Tối ưu bundle JS cuối cùng bằng cách loại bỏ mã chết không bao giờ được dùng đến.

* **Pre-fetching** Chủ động tải trước hoặc cache những tài nguyên có khả năng sắp được cần đến.

* **Dynamic Imports** Tải các module code một cách động dựa trên hành vi của người dùng để tối ưu thời gian tải ban đầu.
