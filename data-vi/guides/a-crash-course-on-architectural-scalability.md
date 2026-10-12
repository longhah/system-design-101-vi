---
title: 'Khoá học cấp tốc về khả năng mở rộng kiến trúc'
description: 'Tìm hiểu về khả năng mở rộng kiến trúc, các điểm nghẽn và kỹ thuật chính.'
image: "https://assets.bytebytego.com/diagrams/0293-a-crash-course-on-architectural-scalability.png"
createdAt: "2024-02-10"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Scalability"
  - "Architecture"
---

![](https://assets.bytebytego.com/diagrams/0293-a-crash-course-on-architectural-scalability.png)

Khả năng mở rộng (scalability) là khả năng của hệ thống xử lý khối lượng công việc tăng lên mà không giảm hiệu năng.

Tuy nhiên, ta cũng có thể nhìn khả năng mở rộng dưới góc độ chiến lược mở rộng.

Khả năng mở rộng là khả năng của hệ thống xử lý khối lượng công việc tăng lên bằng cách áp dụng lặp đi lặp lại một chiến lược hiệu quả về chi phí. Điều này có nghĩa là có thể khó mở rộng hệ thống vượt qua một điểm nhất định nếu chiến lược mở rộng không khả thi về tài chính.

Ba điểm nghẽn chính đối với khả năng mở rộng là:

1. Thành phần tập trung: Có thể trở thành điểm lỗi duy nhất
2. Thành phần có độ trễ cao: Là các thành phần thực hiện thao tác tốn thời gian.
3. Liên kết chặt (Tight Coupling): Khiến các thành phần khó mở rộng

Do đó, để xây dựng hệ thống có khả năng mở rộng, ta nên tuân theo các nguyên tắc phi trạng thái, liên kết lỏng và xử lý bất đồng bộ.

Một số kỹ thuật phổ biến để cải thiện khả năng mở rộng:

* Load Balancing: Phân tán yêu cầu trên nhiều máy chủ để không máy chủ nào thành điểm nghẽn.
* Caching: Lưu thông tin được yêu cầu nhiều nhất trong bộ nhớ.
* Event-Driven Processing: Dùng cách xử lý bất đồng bộ cho các tác vụ chạy lâu.
* Sharding: Chia tập dữ liệu lớn thành các tập con nhỏ hơn gọi là shard để mở rộng theo chiều ngang.
