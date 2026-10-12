---
title: 'PostgreSQL có đang "nuốt chửng" thế giới cơ sở dữ liệu?'
description: 'Khám phá tính linh hoạt của PostgreSQL và tác động của nó lên bối cảnh cơ sở dữ liệu.'
image: "https://assets.bytebytego.com/diagrams/0237-is-postgresql-eating-the-database-world.png"
createdAt: "2024-02-27"
draft: false
categories:
  - database-and-storage
tags:
  - "PostgreSQL"
  - "Databases"
---

![](https://assets.bytebytego.com/diagrams/0237-is-postgresql-eating-the-database-world.png)

Có vẻ như bất kể trường hợp sử dụng nào, PostgreSQL đều hỗ trợ được. Khi còn phân vân, bạn cứ dùng PostgreSQL.

## Các khả năng của PostgreSQL

*   **Chuỗi thời gian (TimeSeries)**

    PostgreSQL tích hợp Timescale, một extension cơ sở dữ liệu chuỗi thời gian mạnh mẽ để xử lý hiệu quả dữ liệu gắn mốc thời gian.

*   **Học máy**

    Với pgVector và PostgresML, Postgres có thể hỗ trợ các khả năng học máy và tìm kiếm tương đồng vector.

*   **OLAP**

    Postgres có thể hỗ trợ OLAP với những công cụ như Hydra, Citus và pg\_analytics.

*   **Cơ sở dữ liệu phái sinh**

    Ngay cả những cơ sở dữ liệu phái sinh như DuckDB, FerretDB, CockroachDB, AlloyDB, YugaByte DB, Supabase, v.v. cũng cung cấp PostgreSQL.

*   **Không gian địa lý (GeoSpatial)**

    PostGIS mở rộng PostgreSQL với các khả năng không gian địa lý, cho phép bạn lưu trữ, truy vấn và phân tích dữ liệu địa lý một cách dễ dàng.

*   **Tìm kiếm**

    Các extension của Postgres như pgroonga, ParadeDB và ZomboDB cung cấp khả năng tìm kiếm toàn văn, đánh chỉ mục văn bản và phân tích dữ liệu.

*   **Liên kết (Federated)**

    Postgres tích hợp liền mạch với nhiều nguồn dữ liệu khác nhau như MongoDB, MySQL, Redis, Oracle, ParquetDB, SQLite, v.v., cho phép truy vấn liên kết và truy cập dữ liệu tập trung.

*   **Đồ thị (Graph)**

    Apache AGE và EdgeDB là những cơ sở dữ liệu đồ thị được xây dựng trên nền PostgreSQL. Ngoài ra, pg\_graphql là một extension cung cấp hỗ trợ GraphQL cho Postgres.
