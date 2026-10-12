---
title: 'TikTok quản lý frontend MonoRepo 200K file như thế nào'
description: 'Chiến lược của TikTok để quản lý MonoRepo frontend lớn với 200K file.'
image: 'https://assets.bytebytego.com/diagrams/0226-how-tiktok-manages-a-200k-file-frontend-monorepo.png'
createdAt: '2024-03-03'
draft: false
categories:
  - real-world-case-studies
tags:
  - Monorepo
  - Performance
---

![](https://assets.bytebytego.com/diagrams/0226-how-tiktok-manages-a-200k-file-frontend-monorepo.png)

MonoRepo, viết tắt của monolithic repository, là chiến lược phát triển phần mềm trong đó một repository duy nhất chứa nhiều dự án, thư viện và dịch vụ.

Những điểm tốt của MonoRepo là:

*   **Chia sẻ code tốt hơn**
*   **Quản lý dependency đơn giản hơn**
*   **Cái nhìn thống nhất về code base**

Tuy nhiên, MonoRepo càng lớn thì các thao tác Git càng chậm.

TikTok gặp tình huống tương tự với MonoRepo TypeScript frontend gồm 200K file.

Để xử lý việc này, TikTok xây dựng một công cụ tên là Sparo, tối ưu hiệu năng các thao tác Git cho các MonoRepo frontend lớn.

Sparo cải thiện đáng kể hiệu năng các thao tác Git. Một số số liệu như sau:

*   Thời gian Git clone giảm từ 40 phút xuống chỉ còn 2 phút.
*   Checkout giảm từ 1,5 phút xuống 30 giây.
*   Status giảm từ 7 giây xuống 1 giây.
*   Thời gian Git commit giảm từ 15 giây xuống 11 giây.
