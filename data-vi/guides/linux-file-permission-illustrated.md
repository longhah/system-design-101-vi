---
title: 'Minh họa quyền truy cập file trên Linux'
description: 'Hiểu quyền truy cập file trên Linux: owner, group và other.'
image: "https://assets.bytebytego.com/diagrams/0259-linux-permissions-copy.png"
createdAt: "2024-03-08"
draft: false
categories:
  - devtools-productivity
tags:
  - "Linux"
  - "File Management"
---

![](https://assets.bytebytego.com/diagrams/0259-linux-permissions-copy.png)

## Quyền sở hữu

Mỗi file hoặc thư mục được gán cho 3 loại chủ sở hữu:

*   **Owner**: owner là người dùng đã tạo ra file hoặc thư mục đó.

*   **Group**: một group có thể có nhiều người dùng. Tất cả người dùng trong group đều có cùng quyền truy cập file hoặc thư mục.

*   **Other**: other là những người dùng không phải owner cũng không thuộc group.

## Quyền truy cập

Chỉ có ba loại quyền đối với một file hoặc thư mục.

*   **Read (r)**: quyền đọc cho phép người dùng đọc nội dung file.

*   **Write (w)**: quyền ghi cho phép người dùng thay đổi nội dung file.

*   **Execute (x)**: quyền thực thi cho phép file được chạy.
