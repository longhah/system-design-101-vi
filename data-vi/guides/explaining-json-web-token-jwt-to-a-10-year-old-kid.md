---
title: 'Giải thích JSON Web Token (JWT) cho bé 10 tuổi'
description: 'Giải thích JSON Web Token (JWT) bằng ngôn ngữ đơn giản cho trẻ em.'
image: "https://assets.bytebytego.com/diagrams/0107-explaining-json-web-token-jwt-to-a-10-year-old-kid.png"
createdAt: "2024-03-15"
draft: false
categories:
  - security
tags:
  - "JWT"
  - "Security"
---

![diagram](https://assets.bytebytego.com/diagrams/0107-explaining-json-web-token-jwt-to-a-10-year-old-kid.png)

Hãy tưởng tượng bạn có một chiếc hộp đặc biệt gọi là JWT. Bên trong hộp có ba phần: header, payload và signature.

Header giống như nhãn dán bên ngoài hộp. Nó cho ta biết đây là loại hộp nào và được bảo vệ ra sao. Nó thường được viết theo định dạng gọi là JSON, chỉ là cách sắp xếp thông tin bằng dấu ngoặc nhọn { } và dấu hai chấm :

Payload giống như thông điệp hay thông tin thật sự bạn muốn gửi. Đó có thể là tên, tuổi hoặc bất kỳ dữ liệu nào bạn muốn chia sẻ. Nó cũng được viết theo định dạng JSON nên dễ hiểu và dễ xử lý.

Còn signature là thứ giúp JWT an toàn. Nó giống như một con dấu đặc biệt mà chỉ người gửi biết cách tạo. Chữ ký được tạo bằng một mã bí mật, giống như mật khẩu. Chữ ký này đảm bảo không ai có thể sửa nội dung JWT mà người gửi không biết.

Khi muốn gửi JWT đến server, bạn đặt header, payload và signature vào trong hộp. Rồi gửi nó đến server. Server có thể dễ dàng đọc header và payload để hiểu bạn là ai và bạn muốn làm gì.
