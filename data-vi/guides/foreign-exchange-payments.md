---
title: 'Thanh toán ngoại hối'
description: 'Tìm hiểu cách thanh toán ngoại hối hoạt động khi mua/bán quốc tế.'
image: "https://assets.bytebytego.com/diagrams/0194-foreign-exchange.png"
createdAt: "2024-03-10"
draft: false
categories:
  - payment-and-fintech
tags:
  - "Payments"
  - "Foreign Exchange"
---

![](https://assets.bytebytego.com/diagrams/0194-foreign-exchange.png)

Người mua trả bằng USD, và người bán châu Âu nhận euro. Việc này hoạt động thế nào?

Quá trình này gọi là ngoại hối (foreign exchange).

Giả sử Bob (người mua) cần trả 100 USD cho Alice (người bán), và Alice chỉ nhận được EUR. Sơ đồ trên minh hoạ quy trình.

1.  Bob gửi 100 USD qua nhà cung cấp thanh toán bên thứ ba. Trong ví dụ là Paypal. Tiền được chuyển từ tài khoản ngân hàng của Bob (Bank B) sang tài khoản của Paypal tại Bank P1.
2.  Paypal cần đổi USD sang EUR. Họ tận dụng nhà cung cấp ngoại hối (Bank E). Paypal gửi 100 USD vào tài khoản USD của mình tại Bank E.
3.  100 USD được bán vào quỹ tiền (funding pool) của Bank E.
4.  Funding pool của Bank E cung cấp 88 EUR đổi lấy 100 USD. Số tiền được đưa vào tài khoản EUR của Paypal tại Bank E.
5.  Tài khoản EUR của Paypal tại Bank P2 nhận 88 EUR.
6.  88 EUR được trả vào tài khoản EUR của Alice tại Bank A.

Giờ hãy xem kỹ thị trường ngoại hối (forex). Nó có 3 tầng:

*   Thị trường bán lẻ. Các funding pool là một phần của thị trường bán lẻ. Để cải thiện hiệu quả, Paypal thường mua trước một lượng ngoại tệ nhất định.
*   Thị trường bán buôn. Mảng bán buôn gồm các ngân hàng đầu tư, ngân hàng thương mại và nhà cung cấp ngoại hối. Nó thường xử lý các lệnh tích luỹ từ thị trường bán lẻ.
*   Những bên tham gia cấp cao nhất. Họ là các ngân hàng thương mại đa quốc gia nắm giữ lượng tiền lớn từ nhiều quốc gia.

Khi funding pool của Bank E cần thêm EUR, nó đi lên thị trường bán buôn để bán USD và mua EUR. Khi thị trường bán buôn tích luỹ đủ lệnh, nó đi lên các bên tham gia cấp cao nhất. Các bước 3.1-3.3 và 4.1-4.3 giải thích cách này hoạt động.
