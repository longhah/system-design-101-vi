---
title: 'Quá trình tiến hoá kiến trúc API của Netflix'
description: 'Khám phá quá trình tiến hoá kiến trúc API của Netflix qua bốn giai đoạn.'
image: 'https://assets.bytebytego.com/diagrams/0290-netflix-api.png'
createdAt: '2024-03-11'
draft: false
categories:
  - real-world-case-studies
tags:
  - API Architecture
  - Netflix
---

![](https://assets.bytebytego.com/diagrams/0290-netflix-api.png)

Kiến trúc API của Netflix trải qua 4 giai đoạn chính.

**Monolith**. Ứng dụng được đóng gói và triển khai dưới dạng monolith, như một tệp Java WAR duy nhất, ứng dụng Rails, v.v. Hầu hết startup bắt đầu với kiến trúc monolith.

**Truy cập trực tiếp (Direct access)**. Trong kiến trúc này, ứng dụng client có thể gửi yêu cầu trực tiếp đến các microservice. Với hàng trăm, thậm chí hàng nghìn microservice, việc phơi bày tất cả cho client là không lý tưởng.

**Lớp tổng hợp gateway (Gateway aggregation layer)**. Một số trường hợp dùng trải qua nhiều dịch vụ, nên ta cần một lớp tổng hợp gateway. Hãy tưởng tượng ứng dụng Netflix cần 3 API (phim, sản xuất, nhân sự) để render giao diện. Lớp tổng hợp gateway giúp làm được điều đó.

**Federated gateway**. Khi số lượng lập trình viên tăng và độ phức tạp miền nghiệp vụ tăng lên, việc phát triển lớp tổng hợp API ngày càng khó. GraphQL federation cho phép Netflix thiết lập một GraphQL gateway duy nhất lấy dữ liệu từ tất cả các API khác.
