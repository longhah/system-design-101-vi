---
title: 'Cách thiết kế Google Docs'
description: 'Tìm hiểu cách thiết kế Google Docs qua hướng dẫn chi tiết này.'
image: "https://assets.bytebytego.com/diagrams/0206-google-doc.png"
createdAt: "2024-03-07"
draft: false
categories:
  - how-it-works
tags:
  - "System Design"
  - "Real-time Collaboration"
---

![](https://assets.bytebytego.com/diagrams/0206-google-doc.png)

1. Client gửi các thao tác chỉnh sửa tài liệu đến WebSocket Server.

2. Giao tiếp thời gian thực được xử lý bởi WebSocket Server.

3. Các thao tác trên tài liệu được lưu bền vững trong Message Queue.

4. File Operation Server tiêu thụ các thao tác do client tạo ra và sinh ra các thao tác đã biến đổi bằng các thuật toán cộng tác.

5. Ba loại dữ liệu được lưu: metadata của file, nội dung file và các thao tác.

Một trong những thách thức lớn nhất là giải quyết xung đột theo thời gian thực. Các thuật toán phổ biến gồm:

*   Operational transformation (OT)
*   Differential Synchronization (DS)
*   Conflict-free replicated data type (CRDT)

Theo trang Wikipedia của nó, Google Doc dùng OT, còn CRDT là một lĩnh vực nghiên cứu đang sôi động cho chỉnh sửa đồng thời theo thời gian thực.
