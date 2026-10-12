---
title: 'Mở rộng Postgres gấp 100 lần tại Figma'
description: 'Tìm hiểu cách Figma mở rộng cơ sở dữ liệu Postgres lên gấp 100 lần.'
image: 'https://assets.bytebytego.com/diagrams/0048-100x-postgres-scaling-at-figma.png'
createdAt: '2024-02-12'
draft: false
categories:
  - real-world-case-studies
tags:
  - Postgres
  - Scaling
---

![](https://assets.bytebytego.com/diagrams/0048-100x-postgres-scaling-at-figma.png)

Với 3 triệu người dùng hằng tháng, lượng người dùng của Figma đã tăng 200% kể từ năm 2018.

Kết quả là cơ sở dữ liệu Postgres của họ chứng kiến mức tăng trưởng lên tới 100 lần.

*   **Mở rộng theo chiều dọc và replication**

    Figma dùng một cơ sở dữ liệu Amazon RDS đơn lẻ, cỡ lớn.

    Bước đầu tiên, họ nâng cấp lên instance lớn nhất hiện có (từ r5.12xlarge lên r5.24xlarge).

    Họ cũng tạo nhiều read replica để mở rộng lưu lượng đọc và thêm PgBouncer làm connection pooler để hạn chế tác động của số lượng kết nối ngày càng tăng.

*   **Phân vùng dọc (Vertical Partitioning)**

    Bước tiếp theo là phân vùng dọc.

    Họ chuyển các bảng lưu lượng cao như "Figma Files" và "Organizations" sang các cơ sở dữ liệu riêng.

    Nhiều instance PgBouncer được dùng để quản lý kết nối cho các cơ sở dữ liệu riêng này.

*   **Phân vùng ngang (Horizontal Partitioning)**

    Theo thời gian, một số bảng vượt quá vài terabyte dữ liệu và hàng tỷ dòng.

    Postgres Vacuum trở thành vấn đề và IOPS tối đa vượt giới hạn của Amazon RDS vào thời điểm đó.

    Để giải quyết, Figma triển khai phân vùng ngang bằng cách chia các bảng lớn ra nhiều cơ sở dữ liệu vật lý.

    Một dịch vụ DBProxy mới được xây dựng để xử lý định tuyến và thực thi truy vấn.
