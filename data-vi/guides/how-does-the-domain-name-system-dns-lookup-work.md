---
title: 'Hệ thống tên miền (DNS) tra cứu như thế nào?'
description: 'Tìm hiểu cách DNS chuyển tên miền thành địa chỉ IP để truy cập web.'
image: "https://assets.bytebytego.com/diagrams/0176-dns-look-up.png"
createdAt: "2024-03-08"
draft: false
categories:
  - computer-fundamentals
tags:
  - "DNS"
  - "Networking"
---

![](https://assets.bytebytego.com/diagrams/0176-dns-look-up.png)

DNS đóng vai trò như một cuốn danh bạ. Nó chuyển các tên miền mà người đọc hiểu được ([google.com](http://google.com/)) thành địa chỉ IP mà máy đọc được ([142.251.46.238](http://142.251.46.238/)).

Để có khả năng mở rộng tốt hơn, các DNS server được tổ chức thành cấu trúc cây phân cấp.

Có 3 cấp DNS server cơ bản:

*   Root name server (.). Nó lưu địa chỉ IP của các TLD (Top Level Domain) name server. Trên toàn cầu có 13 root name server logic.

*   TLD name server. Nó lưu địa chỉ IP của các authoritative name server. Có nhiều loại TLD khác nhau. Ví dụ: TLD chung (.com, .org), TLD mã quốc gia (.us), TLD kiểm thử (.test).

*   Authoritative name server. Nó cung cấp câu trả lời thực tế cho truy vấn DNS. Ta có thể đăng ký authoritative name server với các nhà đăng ký tên miền như GoDaddy, Namecheap, v.v.

Sơ đồ dưới đây minh hoạ cách DNS tra cứu vận hành bên trong:

1.  [google.com](http://google.com/) được nhập vào trình duyệt, và trình duyệt gửi tên miền đến DNS resolver.

2.  Resolver truy vấn một DNS root name server.

3.  Root server phản hồi resolver bằng địa chỉ của một TLD DNS server. Trong trường hợp này là .com.

4.  Resolver sau đó gửi request đến TLD .com.

5.  TLD server phản hồi bằng địa chỉ IP của name server của tên miền, [google.com](http://google.com/) (authoritative name server).

6.  DNS resolver gửi truy vấn đến nameserver của tên miền.

7.  Địa chỉ IP của [google.com](http://google.com/) sau đó được nameserver trả về cho resolver.

8.  DNS resolver phản hồi trình duyệt web bằng địa chỉ IP ([142.251.46.238](http://142.251.46.238/)) của tên miền được yêu cầu ban đầu.

Trung bình một lần tra cứu DNS mất từ 20-120 mili giây (theo YSlow).
