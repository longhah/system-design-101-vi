---
title: 'Số phiên bản có ý nghĩa gì?'
description: 'Hiểu về số phiên bản: MAJOR, MINOR, PATCH và Semantic Versioning.'
image: 'https://assets.bytebytego.com/diagrams/0415-what-do-version-numbers-mean.png'
createdAt: '2024-02-17'
draft: false
categories:
  - api-web-development
tags:
  - Versioning
  - SemVer
---

![](https://assets.bytebytego.com/diagrams/0415-what-do-version-numbers-mean.png)

Semantic Versioning (SemVer) là cách đánh số phiên bản phần mềm nhằm truyền tải ý nghĩa về những thay đổi bên trong một bản phát hành.

*   SemVer dùng số phiên bản ba phần: MAJOR.MINOR.PATCH.
    *   **Phiên bản MAJOR**: Tăng khi có thay đổi API không tương thích.
    *   **Phiên bản MINOR**: Tăng khi thêm chức năng theo cách tương thích ngược.
    *   **Phiên bản PATCH**: Tăng khi có sửa lỗi tương thích ngược.
*   **Quy trình ví dụ**
    *   **Giai đoạn phát triển ban đầu**
        *   Bắt đầu với phiên bản 0.1.0.
    *   **Bản phát hành ổn định đầu tiên**
        *   Đạt bản phát hành ổn định: 1.0.0.
    *   **Các thay đổi tiếp theo**
        *   **Bản phát hành patch**: Cần sửa lỗi cho 1.0.0. Cập nhật lên 1.0.1.
        *   **Bản phát hành minor**: Thêm tính năng mới tương thích ngược vào 1.0.3. Cập nhật lên 1.1.0.
        *   **Bản phát hành major**: Một thay đổi lớn không tương thích ngược được đưa vào 1.2.2. Cập nhật lên 2.0.0.
    *   **Phiên bản đặc biệt và pre-release**
        *   **Phiên bản pre-release**: 1.0.0-alpha, 1.0.0-beta, 1.0.0-rc.1.
        *   **Build metadata**: 1.0.0+20130313144700.
