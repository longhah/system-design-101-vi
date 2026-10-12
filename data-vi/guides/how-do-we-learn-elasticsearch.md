---
title: 'Cách học Elasticsearch'
description: 'Tìm hiểu tính năng, trường hợp dùng và cấu trúc dữ liệu cốt lõi của Elasticsearch.'
image: "https://assets.bytebytego.com/diagrams/0182-elastic-search.jpeg"
createdAt: "2024-03-08"
draft: false
categories:
  - caching-performance
tags:
  - Elasticsearch
  - Search
---

![](https://assets.bytebytego.com/diagrams/0182-elastic-search.jpeg)

Dựa trên thư viện Lucene, Elasticsearch cung cấp khả năng tìm kiếm. Nó là công cụ tìm kiếm full-text phân tán, hỗ trợ đa người thuê (multitenant), có giao diện web HTTP và tài liệu JSON không cần schema. Sơ đồ trên cho thấy phác thảo.

## Tính năng của ElasticSearch:

* Tìm kiếm full-text thời gian thực
* Công cụ phân tích
* Lucene phân tán

## Các trường hợp dùng ElasticSearch:

* Tìm kiếm sản phẩm trên website thương mại điện tử
* Phân tích log
* Tự động hoàn thành, kiểm tra chính tả
* Phân tích business intelligence
* Tìm kiếm full-text trên Wikipedia
* Tìm kiếm full-text trên StackOverflow

Cốt lõi của ElasticSearch nằm ở cấu trúc dữ liệu và việc lập chỉ mục. Điều quan trọng là hiểu cách ES xây dựng **term dictionary** bằng **LSM Tree** (Log-Structured Merge Tree).
