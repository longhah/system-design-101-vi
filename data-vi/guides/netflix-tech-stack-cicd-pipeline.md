---
title: 'Tech stack của Netflix - Pipeline CI/CD'
description: 'Pipeline CI/CD của Netflix: từ lập kế hoạch đến báo cáo sự cố.'
image: 'https://assets.bytebytego.com/diagrams/0287-netflix-ci-cd.png'
createdAt: '2024-03-02'
draft: false
categories:
  - real-world-case-studies
  - devops-cicd
tags:
  - CI/CD
  - Streaming
---

![](https://assets.bytebytego.com/diagrams/0287-netflix-ci-cd.png)

*   **Lập kế hoạch:** Đội kỹ thuật Netflix dùng JIRA để lập kế hoạch và Confluence để viết tài liệu.

*   **Viết code:** Java là ngôn ngữ lập trình chính cho service backend, còn những ngôn ngữ khác được dùng cho các trường hợp sử dụng khác nhau.

*   **Build:** Gradle chủ yếu được dùng để build, và các plugin Gradle được xây dựng để hỗ trợ nhiều trường hợp sử dụng.

*   **Đóng gói:** Gói và các dependency được đóng vào một Amazon Machine Image (AMI) để phát hành.

*   **Kiểm thử:** Việc kiểm thử nhấn mạnh vào trọng tâm của văn hóa production là xây dựng các công cụ chaos.

*   **Triển khai:** Netflix dùng Spinnaker tự phát triển để triển khai theo kiểu canary rollout.

*   **Giám sát:** Các metric giám sát được tập trung trong Atlas, và Kayenta được dùng để phát hiện bất thường.

*   **Báo cáo sự cố:** Sự cố được điều phối theo mức độ ưu tiên, và PagerDuty được dùng để xử lý sự cố.
