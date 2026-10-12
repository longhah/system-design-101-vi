---
title: 'Phân trang trong thiết kế API như thế nào?'
description: 'Tìm hiểu các kỹ thuật phân trang API để truy xuất dữ liệu hiệu quả.'
image: 'https://assets.bytebytego.com/diagrams/0076-api-pagination-101.png'
createdAt: '2024-03-04'
draft: false
categories:
  - api-web-development
tags:
  - API Design
  - Pagination
---

![](https://assets.bytebytego.com/diagrams/0076-api-pagination-101.png)

Phân trang rất quan trọng trong thiết kế API để xử lý tập dữ liệu lớn hiệu quả và cải thiện hiệu năng. Dưới đây là sáu kỹ thuật phân trang phổ biến:

*   **Offset-based Pagination:**

    Kỹ thuật này dùng tham số offset và limit để xác định điểm bắt đầu và số bản ghi cần trả về.

    *   Ví dụ: GET /orders?offset=0&limit=3
    *   Ưu điểm: Đơn giản để triển khai và hiểu.
    *   Nhược điểm: Có thể kém hiệu quả với offset lớn, vì phải quét và bỏ qua các hàng.
*   **Cursor-based Pagination:**

    Kỹ thuật này dùng cursor (định danh duy nhất) để đánh dấu vị trí trong tập dữ liệu. Thông thường, cursor là một chuỗi đã mã hoá trỏ tới một bản ghi cụ thể.

    *   Ví dụ: GET /orders?cursor=xxx
    *   Ưu điểm: Hiệu quả hơn với tập dữ liệu lớn, vì không cần quét các bản ghi bị bỏ qua.
    *   Nhược điểm: Triển khai và hiểu phức tạp hơn một chút.
*   **Page-based Pagination:**

    Kỹ thuật này chỉ định số trang và kích thước mỗi trang.

    *   Ví dụ: GET /items?page=2&size=3
    *   Ưu điểm: Dễ triển khai và sử dụng.
    *   Nhược điểm: Có vấn đề hiệu năng tương tự offset-based khi số trang lớn.
*   **Keyset-based Pagination:**

    Kỹ thuật này dùng một key để lọc tập dữ liệu, thường là khoá chính hoặc cột có index khác.

    *   Ví dụ: GET /items?after\_id=102&limit=3
    *   Ưu điểm: Hiệu quả với tập dữ liệu lớn và tránh vấn đề hiệu năng với offset lớn.
    *   Nhược điểm: Cần key duy nhất và có index, và có thể phức tạp để triển khai.
*   **Time-based Pagination:**

    Kỹ thuật này dùng timestamp hoặc ngày để phân trang qua các bản ghi.

    *   Ví dụ: GET /items?start\_time=xxx&end\_time=yyy
    *   Ưu điểm: Hữu ích cho tập dữ liệu sắp xếp theo thời gian, đảm bảo không bỏ sót bản ghi nếu có bản mới được thêm.
    *   Nhược điểm: Cần timestamp đáng tin cậy và nhất quán.
*   **Hybrid Pagination:**

    Kỹ thuật này kết hợp nhiều kỹ thuật phân trang để tận dụng điểm mạnh của chúng.

    *   Ví dụ: Kết hợp cursor và time-based để cuộn hiệu quả qua các bản ghi sắp xếp theo thời gian.
    *   Ví dụ: GET /items?cursor=abc&start\_time=xxx&end\_time=yyy
    *   Ưu điểm: Có thể cho hiệu năng và tính linh hoạt tốt nhất với tập dữ liệu phức tạp.
    *   Nhược điểm: Triển khai phức tạp hơn và cần thiết kế cẩn thận.
