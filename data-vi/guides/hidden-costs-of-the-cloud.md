---
title: 'Chi phí ẩn của đám mây'
description: 'Khám phá các chi phí ẩn của cloud và cách tránh chi phí bất ngờ.'
image: "https://assets.bytebytego.com/diagrams/0148-cloud-hidden-costs.png"
createdAt: '2024-03-01'
draft: false
categories:
  - cloud-distributed-systems
tags:
  - Cloud Cost
  - Cost Optimization
---

Dù việc bắt đầu có thể rẻ hoặc thậm chí miễn phí, độ phức tạp thường dẫn đến chi phí ẩn, khiến hoá đơn cloud rất lớn.

Mục đích của bài này không phải để ngăn bạn dùng cloud. Mình rất thích cloud. Mình chỉ muốn nâng cao nhận thức về vấn đề này, vì đây là một trong những chủ đề quan trọng ít được bàn đến.

![](https://assets.bytebytego.com/diagrams/0148-cloud-hidden-costs.png)

Dù AWS được dùng làm ví dụ, cấu trúc chi phí tương tự cũng áp dụng cho các nhà cung cấp cloud khác.

## Các chi phí ẩn của Cloud

*   **Sự mơ hồ của Free Tier:** AWS có ba loại ưu đãi miễn phí khác nhau cho các dịch vụ phổ biến. Tuy nhiên, các dịch vụ không nằm trong free tier có thể tính phí bạn. Ngay cả với dịch vụ có cung cấp tài nguyên miễn phí, thường cũng có giới hạn. Vượt giới hạn đó có thể dẫn đến chi phí cao hơn dự kiến.

*   **Elastic IP:** AWS cho phép tối đa năm địa chỉ Elastic IP. Vượt giới hạn này sẽ bị tính một khoản phí nhỏ theo giờ, tuỳ khu vực. Đây là khoản phí định kỳ.

*   **Load Balancer:** Được tính phí theo giờ, kể cả khi không dùng. Ngoài ra, bạn sẽ bị tính thêm phí nếu có dữ liệu vào/ra load balancer.

*   **Phí Elastic Block Storage (EBS):** EBS được tính theo GB mỗi tháng. Bạn sẽ bị tính phí cho cả volume EBS đã gắn và chưa gắn, kể cả khi không dùng.

*   **EBS Snapshot:** Xoá một volume EBS không tự động xoá các snapshot liên quan. Các EBS snapshot mồ côi vẫn xuất hiện trên hoá đơn.

*   **Phí truy cập S3:** Dù giá lưu trữ S3 nhìn chung hợp lý, chi phí liên quan đến việc truy cập các object đã lưu, như yêu cầu GET và LIST, đôi khi có thể vượt chi phí lưu trữ.

*   **Upload dở dang lên S3:** Nếu bạn có multipart upload không thành công trên S3, bạn vẫn bị tính phí cho các phần đã upload thành công. Cần dọn dẹp chúng để tránh chi phí không cần thiết.

*   **Chi phí truyền dữ liệu:** Truyền dữ liệu vào AWS, ví dụ từ trung tâm dữ liệu, là miễn phí. Tuy nhiên, truyền dữ liệu ra khỏi AWS có thể đắt hơn đáng kể.
