---
title: 'Javascript hoạt động thế nào?'
description: 'Tìm hiểu các tính năng cốt lõi của Javascript và cách nó vận hành.'
image: 'https://assets.bytebytego.com/diagrams/0241-javascript-js-explained.png'
createdAt: '2024-02-07'
draft: false
categories:
  - api-web-development
tags:
  - javascript
  - programming
---

![](https://assets.bytebytego.com/diagrams/0241-javascript-js-explained.png)

Cheat sheet dưới đây trình bày những đặc điểm quan trọng nhất của Javascript.

*   **Ngôn ngữ thông dịch**
    Code JavaScript được thực thi bởi trình duyệt hoặc JavaScript engine thay vì được biên dịch sang mã máy từ trước. Điều này khiến nó rất dễ chuyển đổi giữa các nền tảng. Các engine hiện đại như V8 dùng công nghệ Just-In-Time (JIT) để biên dịch code thành mã máy thực thi trực tiếp.
*   **Function là công dân hạng nhất**
    Trong JavaScript, function được đối xử như công dân hạng nhất, nghĩa là chúng có thể được lưu trong biến, truyền làm đối số cho function khác và được trả về từ function.
*   **Kiểu động (Dynamic Typing)**
    JavaScript là ngôn ngữ kiểu lỏng hoặc kiểu động, nghĩa là ta không phải khai báo kiểu của biến từ trước, và kiểu có thể thay đổi lúc chạy.
*   **Thực thi phía client**
    JavaScript hỗ trợ lập trình bất đồng bộ, cho phép các thao tác như đọc file, gọi HTTP request hay truy vấn database chạy nền và kích hoạt callback hoặc promise khi xong. Điều này đặc biệt hữu ích trong phát triển web để cải thiện hiệu năng và trải nghiệm người dùng.
*   **OOP dựa trên prototype**
    Khác với ngôn ngữ hướng đối tượng dựa trên class, JavaScript dùng prototype để kế thừa. Nghĩa là các đối tượng có thể kế thừa thuộc tính và phương thức từ đối tượng khác.
*   **Thu gom rác tự động**
    Garbage collection trong JavaScript là một dạng quản lý bộ nhớ tự động. Mục tiêu chính của garbage collection là thu hồi bộ nhớ bị chiếm bởi các đối tượng mà chương trình không còn dùng nữa, giúp ngăn rò rỉ bộ nhớ và tối ưu hiệu năng ứng dụng.
*   **So với các ngôn ngữ khác**
    JavaScript đặc biệt so với các ngôn ngữ như Python hay Java nhờ vị thế là ngôn ngữ chính cho phát triển web.

    Trong khi Python nổi tiếng với code dễ đọc và linh hoạt, Java nổi tiếng với cấu trúc và độ vững chắc, thì JavaScript là ngôn ngữ thông dịch chạy trực tiếp trên trình duyệt không cần biên dịch, đề cao tính linh hoạt và năng động.
*   **Mối quan hệ với TypeScript**
    TypeScript là superset của JavaScript, nghĩa là nó mở rộng JavaScript bằng cách thêm các tính năng cho ngôn ngữ, nổi bật nhất là chú thích kiểu (type annotation). Mối quan hệ này cho phép mọi code JavaScript hợp lệ cũng được coi là code TypeScript hợp lệ.
*   **Các framework Javascript phổ biến**
    React nổi tiếng với tính linh hoạt và lượng lớn plugin do cộng đồng phát triển, còn Vue thì gọn gàng, trực quan với các tính năng tích hợp cao và phản hồi nhanh. Angular lại cung cấp một bộ quy chuẩn phát triển nghiêm ngặt cho phát triển JS cấp doanh nghiệp.
