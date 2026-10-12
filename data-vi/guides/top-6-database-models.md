---
title: 'Top 6 mô hình cơ sở dữ liệu'
description: 'Khám phá top 6 mô hình cơ sở dữ liệu và những đặc điểm riêng của chúng.'
image: "https://assets.bytebytego.com/diagrams/0369-top-6-database-models.png"
createdAt: "2024-02-22"
draft: false
categories:
  - database-and-storage
tags:
  - "Database Models"
  - "Data Structures"
---

![](https://assets.bytebytego.com/diagrams/0369-top-6-database-models.png)

Sơ đồ trên thể hiện top 6 mô hình dữ liệu.

*   **Mô hình phẳng (Flat Model)**

    Mô hình dữ liệu phẳng là một trong những dạng đơn giản nhất của mô hình cơ sở dữ liệu. Nó tổ chức dữ liệu thành một bảng duy nhất, trong đó mỗi hàng là một bản ghi và mỗi cột là một thuộc tính. Mô hình này tương tự như một bảng tính, dễ hiểu và dễ triển khai. Tuy nhiên, nó không có khả năng xử lý hiệu quả các mối quan hệ phức tạp giữa các thực thể dữ liệu.

*   **Mô hình phân cấp (Hierarchical Model)**

    Mô hình dữ liệu phân cấp tổ chức dữ liệu thành cấu trúc dạng cây, trong đó mỗi bản ghi có một cha duy nhất nhưng có thể có nhiều con. Mô hình này hiệu quả với các tình huống có quan hệ "cha - con" rõ ràng giữa các thực thể dữ liệu. Tuy nhiên, nó gặp khó khăn với quan hệ nhiều - nhiều và có thể trở nên phức tạp, cứng nhắc.

*   **Mô hình quan hệ (Relational Model)**

    Được E.F. Codd giới thiệu năm 1970, mô hình quan hệ biểu diễn dữ liệu trong các bảng (quan hệ), gồm các hàng (tuple) và các cột (thuộc tính). Nó hỗ trợ toàn vẹn dữ liệu và tránh dư thừa nhờ sử dụng khóa và chuẩn hoá. Thế mạnh của mô hình quan hệ nằm ở tính linh hoạt và sự đơn giản của ngôn ngữ truy vấn SQL (Structured Query Language), khiến nó trở thành mô hình dữ liệu được dùng phổ biến nhất cho các hệ cơ sở dữ liệu truyền thống. Nó xử lý hiệu quả quan hệ nhiều - nhiều và hỗ trợ truy vấn, giao dịch phức tạp.

*   **Star Schema**

    Star schema là một mô hình dữ liệu chuyên biệt dùng trong kho dữ liệu (data warehouse) cho các ứng dụng OLAP (Online Analytical Processing). Nó có một bảng fact trung tâm chứa dữ liệu định lượng, đo lường được, bao quanh bởi các bảng dimension chứa thuộc tính mô tả liên quan đến dữ liệu fact. Mô hình này được tối ưu cho hiệu năng truy vấn trong các ứng dụng phân tích, mang lại sự đơn giản và truy xuất dữ liệu nhanh nhờ giảm thiểu số phép join cần thiết.

*   **Mô hình Snowflake**

    Mô hình snowflake là một biến thể của star schema, trong đó các bảng dimension được chuẩn hoá thành nhiều bảng liên quan, giúp giảm dư thừa và tăng tính toàn vẹn dữ liệu. Kết quả là một cấu trúc trông giống bông tuyết. Mặc dù mô hình snowflake có thể dẫn đến truy vấn phức tạp hơn do số phép join tăng lên, nó vẫn mang lại lợi ích về hiệu quả lưu trữ và có thể có ưu thế trong các tình huống mà bảng dimension lớn hoặc được cập nhật thường xuyên.

*   **Mô hình mạng (Network Model)**

    Mô hình dữ liệu mạng cho phép mỗi bản ghi có nhiều cha và nhiều con, tạo thành cấu trúc đồ thị có thể biểu diễn các quan hệ phức tạp giữa các thực thể dữ liệu. Mô hình này khắc phục một số hạn chế của mô hình phân cấp nhờ xử lý hiệu quả quan hệ nhiều - nhiều.
