---
title: 'Google/Apple Maps làm mờ biển số xe và khuôn mặt thế nào'
description: 'Khám phá cách Google/Apple Maps làm mờ dữ liệu nhạy cảm trên Street View.'
image: "https://assets.bytebytego.com/diagrams/0347-street-view-blurring-system.png"
createdAt: "2024-03-02"
draft: false
categories:
  - how-it-works
tags:
  - "Machine Learning"
  - "Image Processing"
---

![](https://assets.bytebytego.com/diagrams/0347-street-view-blurring-system.png)

Sơ đồ dưới đây trình bày một giải pháp có thể dùng trong bối cảnh phỏng vấn.

Kiến trúc tổng quan được chia thành ba giai đoạn:

*   Data pipeline - chuẩn bị tập dữ liệu huấn luyện
*   Blurring pipeline - trích xuất và phân loại đối tượng rồi làm mờ các đối tượng liên quan, ví dụ biển số xe và khuôn mặt.
*   Serving pipeline - phục vụ ảnh street view đã làm mờ cho người dùng.

## Data Pipeline

Bước 1: Ta lấy tập dữ liệu đã gán nhãn để huấn luyện. Các đối tượng được đánh dấu bằng bounding box.

Bước 2-4: Tập dữ liệu trải qua tiền xử lý và tăng cường (augmentation) để được chuẩn hoá và co giãn.

Bước 5-6: Tập dữ liệu đã gán nhãn sau đó được dùng để huấn luyện mô hình machine learning, là mạng 2 giai đoạn.

## Blurring Pipeline

Bước 7-10: Ảnh street view được tiền xử lý, và ranh giới đối tượng được phát hiện trong ảnh. Sau đó các đối tượng nhạy cảm được làm mờ, và ảnh được lưu trong object store.

## Serving Pipeline

Bước 11: Ảnh đã làm mờ giờ có thể được người dùng truy xuất.
