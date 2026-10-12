---
title: 'Lệnh stop-loss là gì và nó hoạt động thế nào?'
description: 'Tìm hiểu về lệnh stop-loss và cách chúng giúp giảm thiểu thua lỗ khi đầu tư.'
image: "https://assets.bytebytego.com/diagrams/0345-stop-loss.jpg"
createdAt: "2024-02-26"
draft: false
categories:
  - payment-and-fintech
tags:
  - "Trading"
  - "Risk Management"
---

![](https://assets.bytebytego.com/diagrams/0345-stop-loss.jpg)

Lệnh stop-loss cho phép chúng ta đặt một mức giá gọi là "giá stop-loss" cho một cổ phiếu. Đây là giá trị do nhà đầu tư chọn, tại đó họ sẽ bán để giảm thiểu thua lỗ trong khoản đầu tư.

Khi giá cổ phiếu chạm mốc stop-loss, lệnh stop-loss được kích hoạt và chuyển thành lệnh thị trường (market order) để bán theo giá thị trường hiện tại.

Ví dụ, giả sử một nhà đầu tư nắm 100 cổ phiếu của ABC Inc. và giá hiện tại là 40$ mỗi cổ phiếu. Nhà đầu tư muốn bán cổ phiếu nếu giá thị trường giảm xuống bằng hoặc dưới 36$ nhằm hạn chế thua lỗ.

Sơ đồ trên minh hoạ cách một lệnh stop-loss được hệ thống giao dịch thực thi.

## Thực thi lệnh stop-loss

*   Nhà đầu tư gửi lệnh stop-loss đến hệ thống giao dịch với 100 cổ phiếu, bán ở mức 36$.

*   Khi nhận được yêu cầu lệnh, trading engine tạo lệnh stop-loss.

*   Trading engine đăng ký nhận dữ liệu thị trường của ABC Inc. từ sàn giao dịch và theo dõi giá thị trường theo thời gian thực.

*   Nếu trading engine phát hiện giá thị trường của ABC Inc. giảm xuống, chẳng hạn 35$, nó lập tức tạo một market order rồi gửi đến sàn để bán 100 cổ phiếu theo giá thị trường tốt nhất hiện tại.

*   Lệnh được khớp (tức khớp với các lệnh mua tốt nhất trên thị trường), thường là tức thời. Sau đó trading engine nhận từ sàn một "fill report" cho biết cổ phiếu đã được bán với giá, chẳng hạn 35,5$ mỗi cổ phiếu.

*   Hệ thống giao dịch thông báo cho nhà đầu tư rằng 100 cổ phiếu đã được bán với giá 35,5$ mỗi cổ phiếu.
