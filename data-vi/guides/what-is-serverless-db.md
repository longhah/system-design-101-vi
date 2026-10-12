---
title: 'Serverless DB là gì?'
description: 'Khám phá serverless database, lợi ích và điểm khác biệt của chúng.'
image: "https://assets.bytebytego.com/diagrams/0329-serverlessdb.jpeg"
createdAt: "2024-02-24"
draft: false
categories:
  - database-and-storage
tags:
  - "Serverless"
  - "Database"
---

![](https://assets.bytebytego.com/diagrams/0329-serverlessdb.jpeg)

Serverless database có phải là tương lai? Serverless database khác gì so với cloud database truyền thống?

Amazon Aurora Serverless, được mô tả trong sơ đồ trên, là một cấu hình tự động mở rộng và dùng theo nhu cầu của Amazon Aurora.

## Các tính năng chính của Aurora Serverless

*   Aurora Serverless có khả năng tự động tăng hoặc giảm dung lượng theo yêu cầu kinh doanh. Ví dụ, một website thương mại điện tử chuẩn bị cho đợt khuyến mãi lớn có thể mở rộng tải sang nhiều database chỉ trong vài mili giây. So với cloud database thông thường vốn đòi hỏi phải cấp phát và quản trị database instance, Aurora Serverless có thể tự động khởi động và tắt.

*   Nhờ tách rời tầng compute khỏi tầng lưu trữ dữ liệu, Aurora Serverless có thể tính phí chính xác hơn. Ngoài ra, Aurora Serverless có thể là sự kết hợp giữa instance được cấp phát trước (provisioned) và serverless, cho phép các database provisioned hiện có trở thành một phần của pool serverless.
