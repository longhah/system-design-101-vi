---
title: 'Lưu trữ mật khẩu an toàn: Hướng dẫn toàn diện'
description: 'Tìm hiểu cách lưu trữ và xác thực mật khẩu an toàn trong cơ sở dữ liệu.'
image: "https://assets.bytebytego.com/diagrams/0321-salt.png"
createdAt: "2024-02-12"
draft: false
categories:
  - security
tags:
  - "password security"
  - "data protection"
---

![](https://assets.bytebytego.com/diagrams/0321-salt.png)

## Những điều KHÔNG nên làm

*   Lưu mật khẩu dưới dạng văn bản thuần là ý tồi vì bất kỳ ai có quyền truy cập nội bộ đều có thể nhìn thấy chúng.

*   Lưu trực tiếp hash của mật khẩu là chưa đủ vì dễ bị tấn công bằng tính toán trước, chẳng hạn như rainbow table.

*   Để giảm thiểu tấn công tính toán trước, ta thêm salt vào mật khẩu.

## Salt là gì?

Theo hướng dẫn của OWASP, “salt là một chuỗi duy nhất, được sinh ngẫu nhiên và thêm vào mỗi mật khẩu như một phần của quá trình băm”.

## Cách lưu mật khẩu và salt?

1.  Salt không cần phải bí mật và có thể được lưu dưới dạng văn bản thuần trong cơ sở dữ liệu. Nó được dùng để đảm bảo kết quả băm là duy nhất cho mỗi mật khẩu.

2.  Mật khẩu có thể được lưu trong cơ sở dữ liệu theo định dạng sau: 𝘩𝘢𝘴𝘩( 𝘱𝘢𝘴𝘴𝘸𝘰𝘳𝘥 + 𝘴𝘢𝘭𝘵).

## Cách xác thực mật khẩu?

Để xác thực mật khẩu, ta thực hiện quy trình sau:

1.  Client nhập mật khẩu.

2.  Hệ thống lấy salt tương ứng từ cơ sở dữ liệu.

3.  Hệ thống nối salt vào mật khẩu rồi băm. Gọi giá trị băm này là H1.

4.  Hệ thống so sánh H1 với H2, trong đó H2 là giá trị băm được lưu trong cơ sở dữ liệu. Nếu chúng giống nhau thì mật khẩu hợp lệ.
