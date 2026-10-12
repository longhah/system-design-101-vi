---
title: 'Xử lý tài khoản Hotspot'
description: 'Học cách xử lý hiệu quả tài khoản hotspot trong hệ thống thanh toán.'
image: "https://assets.bytebytego.com/diagrams/0212-hotspot-accounts.png"
createdAt: "2024-03-02"
draft: false
categories:
  - payment-and-fintech
tags:
  - "Payment Systems"
  - "Scalability"
---

![](https://assets.bytebytego.com/diagrams/0212-hotspot-accounts.png)

Các tài khoản lớn như Nike, Procter & Gamble và Nintendo thường gây ra vấn đề hotspot cho hệ thống thanh toán.

Tài khoản thanh toán hotspot là tài khoản có số lượng lớn thao tác đồng thời.

Ví dụ, khi merchant A bắt đầu khuyến mãi vào ngày Amazon Prime day, họ nhận rất nhiều đơn mua đồng thời. Khi đó, tài khoản của merchant trong cơ sở dữ liệu trở thành tài khoản hotspot do bị cập nhật liên tục.

Trong vận hành bình thường, ta đặt khoá hàng (row lock) trên số dư của merchant khi nó được cập nhật. Tuy nhiên, cơ chế khoá này dẫn đến thông lượng thấp và trở thành nút thắt cổ chai của hệ thống.

Sơ đồ trên cho thấy một số tối ưu hoá.

## Tối ưu hoá

*   **Giới hạn tần suất (Rate limit)**

    Ta có thể giới hạn số yêu cầu trong một khoảng thời gian nhất định. Các yêu cầu còn lại sẽ bị từ chối hoặc thử lại sau. Đây là cách đơn giản để tăng khả năng phản hồi của hệ thống cho một số người dùng, nhưng có thể dẫn đến trải nghiệm người dùng kém.

*   **Tách tài khoản số dư thành các tài khoản con**

    Ta có thể tạo các tài khoản con cho tài khoản của merchant. Như vậy, một yêu cầu cập nhật chỉ khoá một tài khoản con, các tài khoản con còn lại vẫn khả dụng.

*   **Dùng cache để cập nhật số dư trước**

    Ta có thể thiết lập lớp cache để cập nhật số dư của merchant. Sao kê chi tiết và số dư được cập nhật vào cơ sở dữ liệu sau một cách bất đồng bộ. Cache trong bộ nhớ xử lý được thông lượng cao hơn nhiều so với cơ sở dữ liệu.
