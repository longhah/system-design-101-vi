---
title: 'Kiến trúc hướng sự kiện của McDonald''s'
description: 'Khám phá kiến trúc hướng sự kiện của McDonald''s vì khả năng mở rộng và hiệu quả.'
image: 'https://assets.bytebytego.com/diagrams/0266-mcdonald-s-event-driven-architecture.png'
createdAt: '2024-02-18'
draft: false
categories:
  - real-world-case-studies
tags:
  - Event-Driven Architecture
  - Case Study
---

![](https://assets.bytebytego.com/diagrams/0266-mcdonald-s-event-driven-architecture.png)

Bạn nghĩ mình đã biết mọi thứ về McDonald's? Vậy còn kiến trúc hướng sự kiện của họ thì sao?

McDonald's chuẩn hóa các sự kiện bằng những thành phần sau:

*   **Event Registry:** Một registry sự kiện để định nghĩa schema chuẩn hóa.
*   **SDK tùy chỉnh:** Các bộ công cụ phát triển phần mềm (SDK) tùy chỉnh để xử lý sự kiện và xử lý lỗi.
*   **Event Gateway:** Một gateway sự kiện thực hiện xác thực danh tính và phân quyền.
*   **Tiện ích và công cụ:** Các tiện ích và công cụ để sửa sự kiện, giữ cluster khỏe mạnh và thực hiện các tác vụ quản trị.

Để mở rộng việc xử lý sự kiện, McDonald's dùng kiến trúc theo vùng, mang lại tính khả dụng toàn cầu dựa trên AWS. Trong một vùng, các producer chia sự kiện theo domain, và mỗi domain được xử lý bởi một cluster MSK. Cluster tự động mở rộng dựa trên các metric của MSK (ví dụ mức dùng CPU), và quy trình tự động mở rộng dựa trên step-functions cùng các tác vụ gán lại (re-assignment).

Tham khảo: Behind the scenes: [McDonald’s event-driven architecture](https://medium.com/mcdonalds-technical-blog/behind-the-scenes-mcdonalds-event-driven-architecture-51a6542c0d86)
