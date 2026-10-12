---
title: 'Định lý CAP: Một trong những khái niệm bị hiểu lầm nhiều nhất'
description: 'Khám phá định lý CAP, hệ quả và những hiểu lầm phổ biến.'
image: "https://assets.bytebytego.com/diagrams/0131-cap-theorem.jpeg"
createdAt: "2024-03-06"
draft: false
categories:
  - database-and-storage
tags:
  - "distributed systems"
  - "cap theorem"
---

![a close up of text and logo over a white background](https://assets.bytebytego.com/diagrams/0131-cap-theorem.jpeg)

Định lý CAP là một trong những thuật ngữ nổi tiếng nhất trong khoa học máy tính, nhưng mình cá rằng mỗi lập trình viên hiểu một kiểu khác nhau. Hãy xem nó là gì và vì sao dễ gây nhầm lẫn.

Định lý CAP phát biểu rằng một hệ thống phân tán không thể đồng thời cung cấp nhiều hơn hai trong ba đảm bảo sau.

## Consistency (Nhất quán)

Nhất quán nghĩa là mọi client thấy cùng một dữ liệu tại cùng thời điểm, bất kể kết nối tới node nào.

## Availability (Sẵn sàng)

Sẵn sàng nghĩa là mọi client yêu cầu dữ liệu đều nhận được phản hồi, kể cả khi một số node ngừng hoạt động.

## Partition Tolerance (Chịu phân vùng)

Chịu phân vùng nghĩa là hệ thống tiếp tục hoạt động bất chấp các phân vùng mạng.

Cách phát biểu "2 trên 3" có thể hữu ích, nhưng sự đơn giản hoá này có thể gây hiểu lầm.

*   Chọn cơ sở dữ liệu không dễ. Chỉ dựa vào định lý CAP để biện minh cho lựa chọn là chưa đủ. Ví dụ, các công ty không chọn Cassandra cho ứng dụng chat đơn giản chỉ vì nó là hệ thống AP. Cassandra có một loạt đặc tính tốt khiến nó là lựa chọn hấp dẫn để lưu tin nhắn chat. Ta cần tìm hiểu sâu hơn.

*   "CAP chỉ cấm một phần rất nhỏ của không gian thiết kế: tính sẵn sàng và nhất quán hoàn hảo khi có phân vùng, vốn hiếm gặp". Trích từ bài báo: CAP Twelve Years Later: How the "Rules" Have Changed.

*   Định lý nói về 100% tính sẵn sàng và nhất quán. Một cuộc thảo luận thực tế hơn là về đánh đổi giữa độ trễ và tính nhất quán khi không có phân vùng mạng. Xem định lý PACELC để biết thêm.

## Định lý CAP có thực sự hữu ích?

Mình nghĩ nó vẫn hữu ích vì mở ra những cuộc thảo luận về đánh đổi, nhưng đó mới chỉ là một phần câu chuyện. Ta cần đào sâu hơn khi chọn cơ sở dữ liệu phù hợp.
