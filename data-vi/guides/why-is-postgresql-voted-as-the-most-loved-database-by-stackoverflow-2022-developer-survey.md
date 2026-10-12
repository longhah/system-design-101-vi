---
title: 'Vì sao PostgreSQL được bình chọn là database được yêu thích nhất'
description: 'Khám phá lý do PostgreSQL được bình chọn là database được yêu thích nhất trong khảo sát năm 2022.'
image: "https://assets.bytebytego.com/diagrams/0303-postgres.png"
createdAt: "2024-02-25"
draft: false
categories:
  - database-and-storage
tags:
  - "PostgreSQL"
  - "Database"
---

![](https://assets.bytebytego.com/diagrams/0303-postgres.png)

Sơ đồ cho thấy nhiều use case của PostgreSQL - một database bao gồm gần như **mọi use case** mà lập trình viên cần.

## Các use case của PostgreSQL

*   **OLTP (Online Transaction Processing)**

    Ta có thể dùng PostgreSQL cho các thao tác CRUD (Create-Read-Update-Delete).

*   **OLAP (Online Analytical Processing)**

    Ta có thể dùng PostgreSQL cho xử lý phân tích. PostgreSQL dựa trên kiến trúc **HTAP** (Hybrid transactional/analytical processing), nên có thể xử lý tốt cả OLTP lẫn OLAP.

*   **FDW (Foreign Data Wrapper)**

    FDW là một extension có sẵn trong PostgreSQL cho phép ta truy cập một table hoặc schema trong database này từ database khác.

*   **Streaming**

    PipelineDB là một extension của PostgreSQL cho việc tổng hợp time-series hiệu năng cao, được thiết kế để phục vụ các ứng dụng báo cáo và phân tích thời gian thực.

*   **Geospatial**

    PostGIS là phần mở rộng spatial database cho object-relational database PostgreSQL. Nó bổ sung hỗ trợ cho các đối tượng địa lý, cho phép chạy các truy vấn vị trí bằng SQL.

*   **Time Series**

    Timescale mở rộng PostgreSQL cho time series và phân tích. Ví dụ, lập trình viên có thể kết hợp những luồng dữ liệu tài chính và dữ liệu tick liên tục với dữ liệu kinh doanh khác để xây dựng ứng dụng mới và khám phá những hiểu biết độc đáo.

*   **Distributed Table**

    CitusData mở rộng quy mô Postgres bằng cách phân tán dữ liệu & truy vấn.
