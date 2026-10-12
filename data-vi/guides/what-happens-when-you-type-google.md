---
title: 'Điều gì xảy ra khi bạn gõ google.com vào trình duyệt?'
description: 'Khám phá hành trình khi bạn gõ google.com vào trình duyệt.'
image: "https://assets.bytebytego.com/diagrams/0410-what-happens-when-you-type-google-in-your-browser.png"
createdAt: "2024-03-12"
draft: false
categories:
  - technical-interviews
tags:
  - "Networking"
  - "Web Browsers"
---

![What Happens When You Type google.com Into a Browser?](https://assets.bytebytego.com/diagrams/0410-what-happens-when-you-type-google-in-your-browser.png)

1.  Đầu tiên, bạn gõ địa chỉ website vào thanh địa chỉ của trình duyệt.

2.  Trình duyệt kiểm tra cache của nó trước. Nếu cache miss, nó phải tìm địa chỉ IP.

3.  Quá trình tra cứu DNS bắt đầu (hãy coi nó như việc tra số điện thoại). Yêu cầu đi qua nhiều DNS server khác nhau (root, TLD và authoritative). Cuối cùng, địa chỉ IP được lấy về.

4.  Tiếp theo, trình duyệt khởi tạo kết nối TCP như một cái bắt tay. Ví dụ, với HTTP 1.1, client và server thực hiện bắt tay ba bước TCP với các message SYN, SYN-ACK và ACK.

5.  Khi bắt tay thành công, trình duyệt gửi HTTP request đến server và server phản hồi bằng các file HTML, CSS và JS.

6.  Cuối cùng, trình duyệt xử lý mọi thứ. Nó phân tích tài liệu HTML và tạo cây DOM cùng CSSOM.

7.  Trình duyệt thực thi JavaScript và render trang qua nhiều bước (tokenizer, parser, render tree, layout và painting).

8.  Cuối cùng, trang web hiện ra trên màn hình của bạn.
