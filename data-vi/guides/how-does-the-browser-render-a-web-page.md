---
title: 'Trình duyệt render trang web như thế nào'
description: 'Khám phá cách trình duyệt render trang web: từ phân tích HTML đến hiển thị.'
image: 'https://assets.bytebytego.com/diagrams/0090-browser-render-page.jpg'
createdAt: '2024-02-01'
draft: false
categories:
  - api-web-development
tags:
  - browsers
  - rendering
---

![](https://assets.bytebytego.com/diagrams/0090-browser-render-page.jpg)

*   **Phân tích HTML và sinh cây Document Object Model (DOM).**

    Khi trình duyệt nhận dữ liệu HTML từ server, nó phân tích ngay và chuyển thành cây DOM.

*   **Phân tích CSS và sinh cây CSSOM.**

    Các style (file CSS) được tải và phân tích thành CSSOM (CSS Object Model).

*   **Kết hợp cây DOM và cây CSSOM để dựng Render Tree.** Render tree ánh xạ mọi cấu trúc DOM trừ các phần tử vô hình (như `<head>` hoặc thẻ có `display:none;`). Nói cách khác, render tree là biểu diễn trực quan của DOM.

*   **Layout**

    Nội dung trong mỗi phần tử của render tree được tính toán để có thông tin hình học (vị trí, kích thước), gọi là layout.

*   **Painting**

    Sau khi layout xong, render tree được chuyển thành nội dung thực tế trên màn hình. Bước này gọi là painting. Trình duyệt thu được các pixel tuyệt đối của nội dung.

*   **Display**

    Cuối cùng, trình duyệt gửi các pixel tuyệt đối đến GPU và hiển thị chúng lên trang.
