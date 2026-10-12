---
title: 'Những điều quan trọng về HTTP header có thể bạn chưa biết'
description: 'Tìm hiểu về các HTTP header thiết yếu cho giao tiếp client-server.'
image: 'https://assets.bytebytego.com/diagrams/0231-http-header.png'
createdAt: '2024-01-30'
draft: false
categories:
  - api-web-development
tags:
  - HTTP
  - Headers
---

![](https://assets.bytebytego.com/diagrams/0231-http-header.png)

HTTP request giống như việc hỏi xin điều gì đó từ server, còn HTTP response là câu trả lời của server. Nó giống như gửi một tin nhắn và nhận lại phản hồi.

HTTP request header là phần thông tin thêm mà bạn kèm theo khi gửi request, chẳng hạn như bạn đang gửi loại dữ liệu gì hoặc bạn là ai. Trong response header, server cung cấp thông tin về phản hồi mà nó đang gửi cho bạn, chẳng hạn như bạn đang nhận loại dữ liệu nào hoặc liệu bạn có chỉ dẫn đặc biệt nào không.

Header đóng vai trò rất quan trọng trong việc cho phép client và server giao tiếp khi xây dựng các ứng dụng RESTful. Để gửi đúng thông tin kèm theo request và diễn giải chính xác phản hồi của server, bạn cần hiểu rõ các header này.
