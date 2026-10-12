---
title: 'Tech stack của Uber - CI/CD'
description: 'Tech stack CI/CD của Uber: Công cụ và nền tảng cho việc triển khai hiệu quả.'
image: 'https://assets.bytebytego.com/diagrams/0398-uber-tech-stack-ci-cd.png'
createdAt: '2024-02-19'
draft: false
categories:
  - real-world-case-studies
tags:
  - CI/CD
  - Uber
---

Uber là một trong những công ty đổi mới sáng tạo nhất trong lĩnh vực kỹ thuật. Hãy cùng xem tech stack CI/CD của họ.

![](https://assets.bytebytego.com/diagrams/0398-uber-tech-stack-ci-cd.png)

Lưu ý: Bài viết này dựa trên nghiên cứu các blog kỹ thuật của Uber. Nếu bạn phát hiện điểm nào chưa chính xác, hãy cho chúng tôi biết.

*   **Lập kế hoạch dự án:** JIRA

*   **Backend services:** Spring Boot để phát triển backend service. Và để mọi thứ còn nhanh hơn, họ tạo ra một hệ thống cấu hình gọn gàng tên là Flipr, cho phép phát hành cấu hình nhanh chóng.

*   **Vấn đề về code:** Họ phát triển NullAway để xử lý vấn đề NullPointer và NEAL để lint code. Ngoài ra, họ xây dựng Piranha để dọn dẹp các feature flag lỗi thời.

*   **Repository:** Họ tin vào Monorepo. Nó dùng Bazel ở quy mô lớn.

*   **Testing:** Họ dùng SLATE để quản lý các môi trường test ngắn hạn và dựa vào Shadower để load testing bằng cách phát lại lưu lượng production. Họ thậm chí còn phát triển Ballast để đảm bảo trải nghiệm người dùng mượt mà.

*   **Nền tảng thí nghiệm:** dựa trên deep learning và họ đã hào phóng open-source một phần của nó, như Pyro.

*   **Build:** Uber đóng gói service vào container bằng uBuild. Đây là công cụ chủ lực của họ, vận hành bởi Buildkite, cho mọi tác vụ đóng gói.

*   **Triển khai ứng dụng:** Netflix Spinnaker. Đây là công cụ đáng tin cậy giúp đưa mọi thứ lên production một cách trơn tru và hiệu quả.

*   **Monitoring:** Uber tự xây dựng hệ thống monitoring. Họ dùng nền tảng uMetric, xây trên Cassandra, để giữ mọi thứ nhất quán.

*   **Công cụ đặc thù:** Uber dựa vào Peloton cho lập kế hoạch dung lượng, lập lịch và vận hành. Crane xây dựng hạ tầng đa cloud để tối ưu chi phí. Và với uAct cùng dashboard OnCall, họ đã có event tracing và quản lý trực on-call.
