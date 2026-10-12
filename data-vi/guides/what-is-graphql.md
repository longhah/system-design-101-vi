---
title: 'GraphQL là gì?'
description: 'Giải thích GraphQL: một query language cho API.'
image: 'https://assets.bytebytego.com/diagrams/0055-what-is-graphql.png'
createdAt: '2024-03-12'
draft: false
categories:
  - api-web-development
tags:
  - GraphQL
  - API
---

![](https://assets.bytebytego.com/diagrams/0055-what-is-graphql.png)

### Liệu nó có thay thế REST API?

GraphQL là một query language cho API và là runtime để thực thi những truy vấn đó bằng cách dùng type system mà bạn định nghĩa cho dữ liệu của mình. Nó được Meta phát triển nội bộ từ năm 2012 trước khi công bố ra công chúng vào năm 2015.

Khác với REST API truyền thống, GraphQL cho phép client yêu cầu đúng lượng dữ liệu mình cần, nhờ đó có thể lấy dữ liệu từ nhiều nguồn chỉ với một truy vấn. Hiệu quả trong việc truy xuất dữ liệu này có thể cải thiện hiệu năng cho các ứng dụng web và mobile.

GraphQL server nằm giữa client và các backend service. Nó có thể gộp nhiều yêu cầu REST thành một truy vấn. GraphQL server tổ chức tài nguyên theo dạng graph.

GraphQL hỗ trợ query, mutation (áp dụng thay đổi dữ liệu lên tài nguyên) và subscription (nhận thông báo khi schema thay đổi).

**Lợi ích của GraphQL:**

*   GraphQL lấy dữ liệu hiệu quả hơn.
*   GraphQL trả về kết quả chính xác hơn.
*   GraphQL có type system mạnh mẽ để quản lý cấu trúc thực thể, giúp giảm lỗi.
*   GraphQL phù hợp để quản lý microservices phức tạp.

**Nhược điểm của GraphQL**

*   Tăng độ phức tạp.
*   Over fetching do thiết kế
*   Phức tạp trong việc caching
