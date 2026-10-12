---
title: 'Twitter gợi ý dòng thời gian "For You" trong 1,5 giây như thế nào?'
description: 'Giải thích hệ thống gợi ý dòng thời gian "For You" của Twitter.'
image: 'https://assets.bytebytego.com/diagrams/0121-twitter-serving-pipeline.jpeg'
createdAt: '2024-02-22'
draft: false
categories:
  - real-world-case-studies
tags:
  - System Design
  - Recommendation Systems
---

![](https://assets.bytebytego.com/diagrams/0121-twitter-serving-pipeline.jpeg)

Chúng tôi đã dành vài ngày để phân tích nó.

Sơ đồ trên cho thấy pipeline chi tiết dựa trên thuật toán đã được mã nguồn mở.

Quá trình gồm 5 giai đoạn:

*   **Tìm nguồn ứng viên** ~ bắt đầu với 500 triệu Tweet
*   **Lọc toàn cục** ~ rút xuống còn 1500 ứng viên
*   **Chấm điểm & xếp hạng** ~ mạng nơ-ron 48M tham số, ưu tiên Twitter Blue
*   **Lọc** ~ để đạt được sự đa dạng về tác giả và nội dung
*   **Trộn** ~ với gợi ý quảng cáo và Who to Follow

Bài viết được tạo chung bởi ByteByteGo và [Mem](https://www.linkedin.com/company/memdotai/). Xin cảm ơn đặc biệt đến [Scott Mackie](https://www.linkedin.com/in/ACoAABLDe9kBSK7DsORQHK2G1srZCmM1isaUun8), kỹ sư sáng lập tại Mem, đã cùng xây dựng nội dung này.

Mem đang xây dựng trợ lý tri thức đầu tiên trên thế giới. Trong bản tin khách mời của ByteByteGo tuần sau, Mem sẽ chia sẻ những bài học họ rút ra từ quá trình làm việc sâu rộng với các mô hình ngôn ngữ lớn và xây dựng hạ tầng thuần AI.
