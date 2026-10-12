---
title: '6 trường hợp dùng hàng đầu của Object Store'
description: 'Khám phá 6 trường hợp dùng hàng đầu của object store trong quản lý dữ liệu hiện đại.'
image: "https://assets.bytebytego.com/diagrams/0117-explain-the-top-6-use-cases-of-object-stores.png"
createdAt: "2024-02-14"
draft: false
categories:
  - database-and-storage
tags:
  - "Object Storage"
  - "Data Management"
---

![](https://assets.bytebytego.com/diagrams/0117-explain-the-top-6-use-cases-of-object-stores.png)

Object store là gì?

Object store dùng các đối tượng (object) để lưu dữ liệu. So với file storage dùng cấu trúc phân cấp để lưu tệp, hay block storage chia tệp thành các khối kích thước bằng nhau, object storage lưu metadata cùng với đối tượng. Các sản phẩm tiêu biểu gồm AWS S3, Google Cloud Storage và Azure Blob Storage.

Object store linh hoạt về định dạng và dễ mở rộng.

## Trường hợp 1: Lưu trữ dữ liệu lưu trữ lâu dài (Data Archiving)

Với lượng dữ liệu kinh doanh ngày càng tăng, ta không thể lưu tất cả dữ liệu trong hệ thống lưu trữ lõi. Cần có kế hoạch lưu trữ theo tầng. Object store có thể dùng để lưu trữ dữ liệu cũ phục vụ kiểm toán hoặc sao kê khách hàng. Đây là cách tiết kiệm chi phí.

## Trường hợp 2: Lưu trữ dữ liệu phi cấu trúc

Ta thường phải xử lý dữ liệu phi cấu trúc hoặc bán cấu trúc. Trước đây chúng thường được lưu dưới dạng blob trong cơ sở dữ liệu quan hệ, khá kém hiệu quả. Object store phù hợp với nhạc, video và tài liệu văn bản. Các công ty như Spotify hay Netflix dùng object store để lưu trữ tệp media.

## Trường hợp 3: Lưu trữ cloud native

Với ứng dụng cloud-native, ta cần hệ thống lưu trữ dữ liệu linh hoạt và có khả năng mở rộng. Các nhà cung cấp đám mây công cộng lớn có API truy cập dễ dàng tới sản phẩm object store và có thể dùng làm lựa chọn lưu trữ tiết kiệm.

## Trường hợp 4: Data Lake

Hệ thống phân tán có nhiều loại dữ liệu. Data lake dựa trên object store là nơi tốt để các mảng kinh doanh khác nhau đổ dữ liệu phục vụ phân tích hoặc machine learning sau này. Việc đọc và ghi hiệu quả của object store tạo điều kiện cho nhiều bước tiếp theo trong pipeline xử lý dữ liệu, gồm ETL (Extract-Transform-Load) hoặc xây dựng data warehouse.

## Trường hợp 5: Internet vạn vật (IoT)

Cảm biến IoT tạo ra đủ loại dữ liệu. Object store có thể lưu loại dữ liệu chuỗi thời gian này và sau đó chạy phân tích hoặc thuật toán AI trên chúng. Các nhà cung cấp đám mây công cộng lớn cung cấp pipeline để nạp dữ liệu IoT thô vào object store.

## Trường hợp 6: Sao lưu và khôi phục

Object store có thể dùng để lưu bản sao lưu cơ sở dữ liệu hoặc hệ thống tệp. Sau đó, bản sao lưu có thể được tải lên để khôi phục nhanh. Điều này cải thiện tính sẵn sàng của hệ thống.
