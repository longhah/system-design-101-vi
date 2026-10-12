---
title: 'Memcached vs Redis'
description: 'Khám phá những khác biệt chính giữa Memcached và Redis cho việc cache.'
image: "https://assets.bytebytego.com/diagrams/0267-memcached-redis.jpg"
createdAt: "2024-02-25"
draft: false
categories:
  - caching-performance
tags:
  - "memcached"
  - "redis"
---

![](https://assets.bytebytego.com/diagrams/0267-memcached-redis.jpg)

Một câu hỏi phỏng vấn phổ biến - Redis và Memcached khác nhau ở điểm nào?

Sơ đồ trên minh họa những khác biệt chính. Những lợi thế về cấu trúc dữ liệu khiến Redis trở thành lựa chọn tốt cho:

*   Ghi lại số lượt click và số bình luận của mỗi bài viết (hash)

*   Sắp xếp danh sách người dùng đã bình luận và loại trùng người dùng (zset)

*   Cache lịch sử hành vi người dùng và lọc các hành vi độc hại (zset, hash)

*   Lưu thông tin boolean của lượng dữ liệu cực lớn vào không gian nhỏ. Ví dụ, trạng thái đăng nhập, trạng thái thành viên. (bitmap)
