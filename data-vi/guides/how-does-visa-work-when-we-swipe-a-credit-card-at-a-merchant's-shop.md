---
title: 'VISA hoạt động thế nào khi quẹt thẻ tín dụng'
description: 'Khám phá quy trình thanh toán VISA từ uỷ quyền đến quyết toán.'
image: "https://assets.bytebytego.com/diagrams/0403-visa-payment.jpg"
createdAt: "2024-03-13"
draft: false
categories:
  - payment-and-fintech
tags:
  - "VISA"
  - "Payment Processing"
---

![](https://assets.bytebytego.com/diagrams/0403-visa-payment.jpg)

VISA, Mastercard và American Express đóng vai trò mạng lưới thẻ để bù trừ và quyết toán tiền. Ngân hàng thanh toán (acquiring bank) và ngân hàng phát hành (issuing bank) có thể – và thường là – khác nhau. Nếu các ngân hàng tự quyết toán từng giao dịch mà không có bên trung gian, mỗi ngân hàng sẽ phải quyết toán với tất cả các ngân hàng còn lại. Điều này khá kém hiệu quả.

Sơ đồ cho thấy vai trò của VISA trong quy trình thanh toán thẻ tín dụng. Có hai dòng chảy liên quan. Dòng uỷ quyền diễn ra khi khách hàng quẹt thẻ tín dụng. Dòng capture và quyết toán diễn ra khi merchant muốn thu tiền vào cuối ngày.

## Dòng uỷ quyền

*   Bước 0: Ngân hàng phát hành thẻ cấp thẻ tín dụng cho khách hàng của mình.

*   Bước 1: Chủ thẻ muốn mua một sản phẩm và quẹt thẻ tại thiết bị POS (Point of Sale) trong cửa hàng của merchant.

*   Bước 2: Thiết bị POS gửi giao dịch đến ngân hàng thanh toán, đơn vị đã cung cấp thiết bị POS.

*   Bước 3 và 4: Ngân hàng thanh toán gửi giao dịch đến mạng lưới thẻ, còn gọi là card scheme. Mạng lưới thẻ gửi giao dịch đến ngân hàng phát hành để phê duyệt.

*   Bước 4.1, 4.2 và 4.3: Ngân hàng phát hành phong toả số tiền nếu giao dịch được phê duyệt. Kết quả phê duyệt hoặc từ chối được gửi về acquirer, cũng như thiết bị POS.

## Dòng capture và quyết toán

*   Bước 1 và 2: Merchant muốn thu tiền vào cuối ngày, nên họ bấm "capture" trên thiết bị POS. Các giao dịch được gửi đến acquirer theo lô. Acquirer gửi file lô chứa giao dịch đến mạng lưới thẻ.

*   Bước 3: Mạng lưới thẻ thực hiện bù trừ cho các giao dịch thu thập từ nhiều acquirer khác nhau, và gửi file bù trừ đến các ngân hàng phát hành tương ứng.

*   Bước 4: Các ngân hàng phát hành xác nhận tính đúng đắn của file bù trừ, và chuyển tiền đến các ngân hàng thanh toán liên quan.

*   Bước 5: Ngân hàng thanh toán sau đó chuyển tiền đến ngân hàng của merchant.

*   Bước 4: Mạng lưới thẻ bù trừ các giao dịch từ nhiều ngân hàng thanh toán khác nhau. Bù trừ là quá trình các giao dịch đối ứng lẫn nhau được cấn trừ, nhờ đó tổng số giao dịch giảm đi.

Trong quá trình này, mạng lưới thẻ gánh trách nhiệm giao tiếp với từng ngân hàng và nhận phí dịch vụ để bù lại.
