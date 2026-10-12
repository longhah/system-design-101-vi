---
title: 'Điều gì xảy ra khi bạn gõ URL vào trình duyệt?'
description: 'Khám phá hành trình của một URL từ lúc nhập vào trình duyệt đến khi hiển thị trang web.'
image: "https://assets.bytebytego.com/diagrams/0393-type-a-url-into-your-browser.png"
createdAt: "2024-03-13"
draft: false
categories:
  - technical-interviews
tags:
  - "Networking"
  - "Browsers"
---

![](https://assets.bytebytego.com/diagrams/0393-type-a-url-into-your-browser.png)

Sơ đồ trên minh hoạ các bước.

- Bob gõ một URL vào trình duyệt và nhấn Enter. Trong ví dụ này, URL gồm 4 phần:
  - **scheme** - *http://*. Phần này cho trình duyệt biết dùng HTTP để gửi kết nối đến server.
  - **domain** - *example.com*. Đây là tên miền của site.
  - **path** - *product/electric*. Đây là đường dẫn trên server đến tài nguyên được yêu cầu: phone.
  - **resource** - *phone*. Đây là tên tài nguyên mà Bob muốn truy cập.

- Trình duyệt tra cứu địa chỉ IP cho tên miền bằng truy vấn DNS (domain name system). Để quá trình tra cứu nhanh, dữ liệu được cache ở nhiều tầng khác nhau: cache trình duyệt, cache hệ điều hành, cache mạng nội bộ và cache của ISP.
  - Nếu không tìm thấy địa chỉ IP ở bất kỳ cache nào, trình duyệt sẽ đến các DNS server để thực hiện truy vấn DNS đệ quy cho đến khi tìm được địa chỉ IP (chủ đề này sẽ được trình bày trong bài khác).

- Giờ đã có địa chỉ IP của server, trình duyệt thiết lập kết nối TCP với server.

- Trình duyệt gửi HTTP request đến server. Request trông như sau:

  ```
  𝘎𝘌𝘛 /𝘱𝘩𝘰𝘯𝘦 𝘏𝘛𝘛𝘗/1.1
  𝘏𝘰𝘴𝘵: 𝘦𝘹𝘢𝘮𝘱𝘭𝘦.𝘤𝘰𝘮
  ```

- Server xử lý yêu cầu và gửi lại phản hồi. Với phản hồi thành công (status code là 200). Phản hồi HTML có thể trông như sau:

  ```
  𝘏𝘛𝘛𝘗/1.1 200 𝘖𝘒
  𝘋𝘢𝘵𝘦: 𝘚𝘶𝘯, 30 𝘑𝘢𝘯 2022 00:01:01 𝘎𝘔𝘛
  𝘚𝘦𝘳𝘷𝘦𝘳: 𝘈𝘱𝘢𝘤𝘩𝘦
  𝘊𝘰𝘯𝘵𝘦𝘯𝘵-𝘛𝘺𝘱𝘦: 𝘵𝘦𝘹𝘵/𝘩𝘵𝘮𝘭; 𝘤𝘩𝘢𝘳𝘴𝘦𝘵=𝘶𝘵𝘧-8
  
  <**!𝘋𝘖𝘊𝘛𝘠𝘗𝘌** 𝘩𝘵𝘮𝘭>
  <**𝘩𝘵𝘮𝘭** 𝘭𝘢𝘯𝘨="𝘦𝘯">
  𝘏𝘦𝘭𝘭𝘰 𝘸𝘰𝘳𝘭𝘥
  </**𝘩𝘵𝘮𝘭**\>
  ```

- Trình duyệt render nội dung HTML.
