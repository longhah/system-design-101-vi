---
title: 'CSS (Cascading Style Sheets) là gì?'
description: 'CSS là một markup language dùng để mô tả cách trình bày của trang web.'
image: 'https://assets.bytebytego.com/diagrams/0408-what-is-css-cascading-style-sheets.png'
createdAt: '2024-02-03'
draft: false
categories:
  - api-web-development
tags:
  - CSS
  - Web Development
---

![](https://assets.bytebytego.com/diagrams/0408-what-is-css-cascading-style-sheets.png)

Phát triển front-end không chỉ cần trình bày nội dung mà còn phải đẹp. CSS là một markup language dùng để mô tả cách các phần tử trên trang web nên được hiển thị.

*   **CSS làm gì**
    CSS tách nội dung và cách trình bày của một tài liệu. Trong những ngày đầu của phát triển web, HTML đảm nhiệm cả nội dung lẫn style.

    CSS chia tách cấu trúc (HTML) và style (CSS). Điều này mang lại nhiều lợi ích, ví dụ khi ta đổi bảng màu của một trang web, tất cả những gì cần làm là chỉnh sửa tệp CSS.
*   **CSS hoạt động thế nào**
    CSS gồm một selector và một tập thuộc tính, có thể coi như các quy tắc riêng lẻ. Selector dùng để xác định các phần tử HTML mà ta muốn thay đổi style, còn thuộc tính là những mô tả style cụ thể cho các phần tử đó, như màu sắc, kích thước, vị trí, v.v.

    Ví dụ, nếu muốn tất cả văn bản trong một đoạn văn có màu xanh dương, ta viết mã CSS như sau:
    p { color: blue; }
    Ở đây "p" là selector và "color: blue" là thuộc tính khai báo màu của văn bản đoạn văn là xanh dương.
*   **Tính cascading trong CSS**
    Khái niệm cascading (xếp tầng) rất quan trọng để hiểu CSS.

    Khi nhiều quy tắc style xung đột, trình duyệt cần quyết định dùng quy tắc nào dựa trên một quy tắc ưu tiên cụ thể. Quy tắc có trọng số cao nhất sẽ thắng. Trọng số có thể được xác định bởi nhiều yếu tố, bao gồm loại selector và thứ tự trong mã nguồn.
*   **Khả năng layout mạnh mẽ của CSS**
    Trước đây, CSS chỉ dùng cho những hiệu ứng hình ảnh đơn giản như màu chữ, kiểu font hay nền. Ngày nay, CSS đã phát triển thành một công cụ layout mạnh mẽ có thể xử lý những thiết kế phức tạp.

    Hai module layout phổ biến của CSS là "Flexbox" và "Grid", giúp dễ dàng tạo thiết kế responsive và đặt vị trí chính xác các phần tử web, nên lập trình viên web không còn phải phụ thuộc vào table hay layout float phức tạp nữa.
*   **Animation trong CSS**
    Animation và các phần tử tương tác có thể nâng cao đáng kể trải nghiệm người dùng.

    CSS3 giới thiệu các tính năng animation cho phép ta biến đổi và tạo hiệu ứng cho phần tử mà không cần dùng JavaScript. Ví dụ, quy tắc "@keyframes" định nghĩa các chuỗi animation, và thuộc tính `transition` có thể dùng để thiết lập hiệu ứng chuyển động từ trạng thái này sang trạng thái khác.
*   **Thiết kế responsive**
    CSS cho phép layout và style của website thích ứng với các kích thước màn hình và độ phân giải khác nhau, nhờ đó ta có thể mang lại trải nghiệm duyệt web tối ưu cho nhiều thiết bị như điện thoại, máy tính bảng và máy tính.
