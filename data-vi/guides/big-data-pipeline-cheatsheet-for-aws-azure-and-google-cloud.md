---
title: 'Bảng tóm tắt Big Data Pipeline cho AWS, Azure và Google Cloud'
description: 'Bảng tóm tắt big data pipeline cho AWS, Azure và Google Cloud.'
image: "https://assets.bytebytego.com/diagrams/0086-big-data-pipeline-cheatsheet-for-aws-azure-and-gcp.png"
createdAt: "2024-03-14"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Big Data"
  - "Cloud Computing"
---

![](https://assets.bytebytego.com/diagrams/0086-big-data-pipeline-cheatsheet-for-aws-azure-and-gcp.png)

Mỗi nền tảng cung cấp bộ dịch vụ toàn diện bao phủ toàn bộ vòng đời:

*   Ingestion (Thu thập): Thu thập dữ liệu từ nhiều nguồn

*   Data Lake: Lưu dữ liệu thô

*   Computation (Tính toán): Xử lý và phân tích dữ liệu

*   Data Warehouse: Lưu dữ liệu có cấu trúc

*   Presentation (Trình bày): Trực quan hoá và báo cáo insight

AWS dùng các dịch vụ như Kinesis cho data streaming, S3 để lưu trữ, EMR để xử lý, RedShift làm warehouse và QuickSight để trực quan hoá.

Pipeline của Azure gồm Event Hubs để thu thập, Data Lake Store để lưu trữ, Databricks để xử lý, Cosmos DB làm warehouse và Power BI để trình bày.

GCP cung cấp PubSub cho data streaming, Cloud Storage cho data lake, DataProc và DataFlow để xử lý, BigQuery làm warehouse và Data Studio để trực quan hoá.
