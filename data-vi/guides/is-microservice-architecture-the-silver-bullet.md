---
title: 'Kiến trúc microservice có phải là viên đạn bạc?'
description: 'Tìm hiểu khi nào microservice không phải là lựa chọn tốt nhất cho kiến trúc của bạn.'
image: "https://assets.bytebytego.com/diagrams/0278-monolithic-arch-use-cases.jpg"
createdAt: "2024-02-24"
draft: false
categories:
  - software-architecture
tags:
  - "microservices"
  - "architecture patterns"
---

Sơ đồ trên cho thấy vì sao các ứng dụng **game thời gian thực** và **giao dịch độ trễ thấp** không nên dùng kiến trúc microservice.

![](https://assets.bytebytego.com/diagrams/0278-monolithic-arch-use-cases.jpg)

Các ứng dụng này có một số đặc điểm chung khiến chúng chọn kiến trúc nguyên khối (monolithic):

*   Những ứng dụng này rất **nhạy cảm với độ trễ**. Với game thời gian thực, độ trễ phải ở mức mili-giây; với giao dịch độ trễ thấp, độ trễ phải ở mức micro-giây. Ta không thể tách các service thành những tiến trình khác nhau vì độ trễ mạng là không thể chấp nhận được.

*   Kiến trúc microservice thường **phi trạng thái**, và trạng thái được lưu bền trong cơ sở dữ liệu. Game thời gian thực và giao dịch độ trễ thấp cần **lưu trạng thái trong bộ nhớ** để cập nhật nhanh chóng. Ví dụ, khi một nhân vật bị thương trong game, ta không muốn thấy cập nhật đó xuất hiện sau 3 giây. Kiểu trải nghiệm người dùng đó có thể giết chết một tựa game.

*   Game thời gian thực và giao dịch độ trễ thấp cần giao tiếp với server với tần suất cao, và các request cần đi tới cùng một instance đang chạy. Vì vậy cần có kết nối **web socket** và **định tuyến sticky**.

Vậy nên kiến trúc microservice được thiết kế để giải quyết vấn đề cho một số lĩnh vực nhất định. Khi thiết kế ứng dụng, chúng ta cần nghĩ tới chữ "vì sao".
