---
title: '5 hàm gộp dữ liệu với Pandas'
description: 'Khám phá 5 hàm Pandas để gộp và phân tích dữ liệu hiệu quả.'
image: 'https://assets.bytebytego.com/diagrams/0192-five-pandas.jpg'
createdAt: '2024-03-08'
draft: false
categories:
  - ai-machine-learning
tags:
  - Pandas
  - Data Manipulation
---

![](https://assets.bytebytego.com/diagrams/0192-five-pandas.jpg)

Làm sao gộp dữ liệu nhanh mà không cần Microsoft Excel?

Dưới đây là 5 hàm pandas hữu ích cho phân tích dữ liệu thực tế.

- **Concat:** hàm này hỗ trợ ghép hai bảng theo chiều dọc và chiều ngang. Concat có thể nhanh chóng gộp dữ liệu từ các shard khác nhau.
- **Append:** hàm này hỗ trợ thêm dữ liệu vào bảng có sẵn. Append có thể dùng trong web crawler. Dữ liệu mới có thể được nối vào bảng khi crawl được.
- **Merge:** hàm này hỗ trợ ghép theo chiều ngang dựa trên khoá. Nó hoạt động tương tự join trong cơ sở dữ liệu. Merge có thể dùng để gộp dữ liệu từ các miền khác nhau có cùng khoá.
- **Join:** hàm này hoạt động tương tự outer join trong cơ sở dữ liệu.
- **Combine:** hàm này có thể áp dụng phép tính khi gộp hai bảng. Ví dụ bên dưới chọn giá trị nhỏ hơn cho ô. Combine hữu ích trong quá trình làm sạch dữ liệu.
