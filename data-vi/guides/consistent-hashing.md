---
title: 'Giải thích Consistent Hashing'
description: 'Khám phá consistent hashing: lợi ích và ứng dụng thực tế.'
image: "https://assets.bytebytego.com/diagrams/0151-consistent-hashing.png"
createdAt: "2024-03-07"
draft: false
categories:
  - database-and-storage
tags:
  - "Consistent Hashing"
  - "Distributed Systems"
---

![](https://assets.bytebytego.com/diagrams/0151-consistent-hashing.png)

## Thuật toán 1: Consistent Hashing

Amazon DynamoDB, Apache Cassandra, Discord và Akamai CDN có điểm chung gì?

Tất cả đều dùng consistent hashing. Cùng tìm hiểu ngay.

## Vấn đề của hashing đơn giản là gì?

Trong hệ thống phân tán quy mô lớn, dữ liệu không vừa trong một máy chủ. Chúng được "phân tán" trên nhiều máy. Đây gọi là mở rộng theo chiều ngang.

Để xây dựng hệ thống như vậy với hiệu năng dự đoán được, điều quan trọng là phân phối dữ liệu đều trên các máy chủ đó.

Hashing đơn giản: serverIndex = hash(key) % N, trong đó N là kích thước của server pool

Cách này hoạt động tốt khi kích thước cụm cố định và phân phối dữ liệu đều. Nhưng khi thêm máy chủ mới để đáp ứng nhu cầu mới, hoặc khi gỡ máy chủ hiện có, nó gây ra một cơn bão cache miss và rất nhiều đối tượng phải di chuyển.

## Consistent hashing

Consistent hashing là kỹ thuật hiệu quả để giảm thiểu vấn đề này.

Mục tiêu của consistent hashing đơn giản. Ta muốn gần như mọi đối tượng vẫn được gán cho cùng một máy chủ dù số lượng máy chủ thay đổi.

Như trong sơ đồ, dùng hàm băm, ta băm mỗi máy chủ theo tên hoặc địa chỉ IP, và đặt máy chủ lên vòng tròn (ring). Tiếp theo, ta băm mỗi đối tượng theo khoá bằng cùng hàm băm.

Để tìm máy chủ cho một đối tượng, ta đi theo chiều kim đồng hồ từ vị trí khoá đối tượng trên vòng cho đến khi gặp một máy chủ. Tiếp tục ví dụ, khoá 0 nằm trên server 0, khoá 1 nằm trên server 1.

Giờ hãy xem điều gì xảy ra khi thêm một máy chủ.

Ở đây ta chèn máy chủ mới s4 vào bên trái s0 trên vòng. Lưu ý chỉ k0 cần di chuyển từ s0 sang s4. Đó là vì s4 là máy chủ đầu tiên k0 gặp khi đi theo chiều kim đồng hồ từ vị trí của k0 trên vòng. Các khoá k1, k2 và k3 không bị ảnh hưởng.

## Consistent hashing được dùng thế nào trong thực tế

*   **Amazon DynamoDB và Apache Cassandra:** giảm thiểu di chuyển dữ liệu khi cân bằng lại

*   **Mạng phân phối nội dung như Akamai:** phân phối nội dung web đều giữa các edge server

*   **Load balancer như Google Network Load Balancer:** phân phối đều các kết nối bền vững trên các máy chủ backend
