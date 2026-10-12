---
title: 'Xây dựng ứng dụng chat đơn giản với Redis'
description: 'Học cách xây dựng ứng dụng chat đơn giản bằng Redis pub/sub.'
image: "https://assets.bytebytego.com/diagrams/0314-redis-chat.jpg"
createdAt: "2024-03-04"
draft: false
categories:
  - how-it-works
tags:
  - Redis
  - Chat Application
---

![](https://assets.bytebytego.com/diagrams/0314-redis-chat.jpg)

Làm sao xây dựng ứng dụng chat đơn giản bằng Redis?

Sơ đồ dưới đây cho thấy cách tận dụng chức năng pub-sub của Redis để phát triển ứng dụng chat.

## Giai đoạn 1: Khởi tạo kết nối

*   Bước 1 và 2: Bob mở ứng dụng chat. Một web socket được thiết lập giữa client và server.

*   Bước 3 và 4: Pub-sub server thiết lập nhiều kết nối tới Redis. Một kết nối dùng để cập nhật mô hình dữ liệu Redis và publish tin nhắn vào một topic. Các kết nối khác dùng để subscribe và lắng nghe cập nhật của các topic.

*   Bước 5 và 6: Ứng dụng client của Bob cần danh sách thành viên chat và danh sách tin nhắn lịch sử. Thông tin được lấy từ Redis và gửi tới ứng dụng client.

*   Bước 7 và 8: Vì Bob là thành viên mới tham gia ứng dụng chat, một tin nhắn được publish vào topic "member\_add", nhờ đó những người tham gia khác thấy được Bob.

## Giai đoạn 2: Xử lý tin nhắn

*   Bước 1: Bob gửi tin nhắn cho Alice trong ứng dụng chat.

*   Bước 2: Tin nhắn chat mới được thêm vào Redis SortedSet bằng lệnh 'zadd'. Các tin nhắn được sắp xếp theo thời gian đến. Sau đó pub-sub server publish tin nhắn vào topic "messages" để các subscriber nhận được.

*   Bước 3: Ứng dụng client của Alice nhận tin nhắn chat từ Bob.
