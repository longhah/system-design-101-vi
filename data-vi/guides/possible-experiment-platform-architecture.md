---
title: 'Kiến trúc nền tảng thí nghiệm'
description: 'Khám phá kiến trúc của một nền tảng thí nghiệm với các thành phần chính.'
image: "https://assets.bytebytego.com/diagrams/0189-experiment-framework.jpg"
createdAt: "2024-03-08"
draft: false
categories:
  - how-it-works
tags:
  - "A/B Testing"
  - "Experimentation"
---

[![diagram](https://assets.bytebytego.com/diagrams/0189-experiment-framework.jpg)](https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd79ea50e-e386-41c9-9f66-e28006ed1115_1677x1536.jpeg)

Kiến trúc của một nền tảng thí nghiệm tiềm năng được mô tả trong sơ đồ dưới đây. Nội dung của hình này đến từ cuốn sách "Trustworthy Online Controlled Experiments" (do tôi vẽ lại). Nền tảng gồm 4 thành phần cấp cao.

## Các thành phần chính

*   **Định nghĩa, thiết lập và quản lý thí nghiệm qua giao diện UI.** Chúng được lưu trong cấu hình của hệ thống thí nghiệm.

*   **Triển khai thí nghiệm** lên cả phía server và client (bao gồm cả việc gán variant và tham số hoá).

*   **Instrumentation cho thí nghiệm.**

*   **Phân tích thí nghiệm.**
