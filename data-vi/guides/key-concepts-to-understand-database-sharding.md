---
title: 'Những khái niệm then chốt để hiểu về sharding cơ sở dữ liệu'
description: 'Khám phá các khái niệm then chốt của sharding cơ sở dữ liệu với chiến lược dọc/ngang.'
image: "https://assets.bytebytego.com/diagrams/0096-dbshards.png"
createdAt: "2024-03-09"
draft: false
categories:
  - database-and-storage
tags:
  - "Database Sharding"
  - "Database Design"
---

![](https://assets.bytebytego.com/diagrams/0096-dbshards.png)

Trong tài liệu súc tích và trực quan này, chúng tôi phân tích các khái niệm then chốt của việc phân vùng cơ sở dữ liệu, giải thích cả chiến lược dọc lẫn chiến lược ngang.

## Sharding theo khoảng giá trị (Range-Based)

Chia dữ liệu của bạn thành các khoảng riêng biệt. Hãy nghĩ về nó như việc sắp sách theo thể loại lên các kệ riêng.

## Sharding theo khóa (có pha một chút băm %3)

Hãy tưởng tượng mỗi phần dữ liệu có một khóa duy nhất, và ta phân phối chúng dựa trên một quy tắc cụ thể. Giống như sắp bài tây theo chất và số.

## Sharding theo bảng chỉ dẫn (Directory-Based)

Một bảng chỉ dẫn, giống như danh bạ điện thoại, giúp bạn nhanh chóng tìm được thông tin cần thiết. Tương tự, kỹ thuật này dùng một bảng chỉ dẫn để định tuyến dữ liệu hiệu quả.
