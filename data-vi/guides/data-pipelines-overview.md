---
title: 'Tổng quan về Data Pipeline'
description: 'Tìm hiểu các giai đoạn thiết yếu của data pipeline.'
image: 'https://assets.bytebytego.com/diagrams/0157-data-pipeline-overview.png'
createdAt: '2024-03-14'
draft: false
categories:
  - ai-machine-learning
tags:
  - data-pipelines
  - data-processing
---

![](https://assets.bytebytego.com/diagrams/0157-data-pipeline-overview.png)

Data pipeline là thành phần nền tảng để quản lý và xử lý dữ liệu hiệu quả trong các hệ thống hiện đại. Các pipeline này thường gồm 5 giai đoạn chính: Collect, Ingest, Store, Compute và Consume.

## Collect (Thu thập):

Dữ liệu được lấy từ kho dữ liệu, luồng dữ liệu và ứng dụng, có nguồn từ xa từ thiết bị, ứng dụng hoặc hệ thống nghiệp vụ.

## Ingest (Nạp):

Trong quá trình nạp, dữ liệu được tải vào hệ thống và được tổ chức trong các hàng đợi sự kiện.

## Store (Lưu trữ):

Sau khi nạp, dữ liệu đã tổ chức được lưu trong data warehouse, data lake và data lakehouse, cùng nhiều hệ thống khác như cơ sở dữ liệu, đảm bảo lưu trữ sau khi nạp.

## Compute (Tính toán):

Dữ liệu được tổng hợp, làm sạch và xử lý để phù hợp với tiêu chuẩn công ty, gồm các tác vụ như chuyển đổi định dạng, nén dữ liệu và phân vùng. Giai đoạn này dùng cả kỹ thuật xử lý batch và stream.

## Consume (Sử dụng):

Dữ liệu đã xử lý được cung cấp để sử dụng qua các công cụ phân tích và trực quan hoá, kho dữ liệu vận hành, công cụ ra quyết định, ứng dụng hướng người dùng, dashboard, khoa học dữ liệu, dịch vụ machine learning, business intelligence và phân tích tự phục vụ.

Hiệu quả của từng giai đoạn góp phần vào thành công chung của các hoạt động dựa trên dữ liệu trong tổ chức.
