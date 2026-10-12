---
title: 'Ví số: Ngân hàng và Blockchain'
description: 'Khám phá sự khác biệt giữa ví số ở ngân hàng và blockchain.'
image: "https://assets.bytebytego.com/diagrams/0087-blockchains.png"
createdAt: "2024-02-25"
draft: false
categories:
  - payment-and-fintech
tags:
  - "Blockchain"
  - "Digital Wallets"
---

Blockchain thay đổi thiết kế ví số như thế nào? Vì sao VISA và PayPal đầu tư vào blockchain?

![](https://assets.bytebytego.com/diagrams/0087-blockchains.png)

## Trong hệ thống ngân hàng

*   Quy trình nạp tiền: Bob đến Bank of America (BoA) mở tài khoản và gửi 100 USD. Một tài khoản mới B1234 được tạo trong hệ thống ví cho Bob. Tiền mặt vào kho tiền của ngân hàng và ví của Bob giờ có 100 USD. Nếu Bob muốn dùng dịch vụ ngân hàng của Citibank (Citi), anh ấy phải làm lại toàn bộ quy trình.

*   Quy trình chuyển tiền: Bob mở ứng dụng BoA và chuyển 50 USD vào tài khoản của Alice tại Citi. Số tiền bị trừ khỏi tài khoản B1234 của Bob và được cộng vào tài khoản C512 của Alice. Việc chuyển tiền mặt thực tế không diễn ra ngay. Nó diễn ra sau khi BoA và Citi quyết toán mọi giao dịch vào cuối ngày.

*   Quy trình rút tiền: Bob rút 50 USD còn lại từ tài khoản B1234. Số tiền bị trừ khỏi B1234, và Bob nhận tiền mặt.

## Với Blockchain

*   Nạp & Rút: Blockchain hỗ trợ tiền mã hoá, không có tiền mặt. Bob cần tạo một địa chỉ làm người nhận chuyển khoản và lưu private key trong ví crypto như Metamask. Sau đó Bob có thể nhận tiền mã hoá.

*   Chuyển tiền: Bob mở Metamask, nhập địa chỉ của Alice và gửi 2 ETH. Sau đó Bob ký giao dịch để cho phép chuyển bằng private key. Khi giao dịch này được xác nhận trên blockchain, địa chỉ của Bob có 8 ETH và địa chỉ của Alice có 101 ETH.

👉 Bạn có thấy sự khác biệt không?

Blockchain là sổ cái phân tán. Nó cung cấp giao diện thống nhất để xử lý các thao tác thông dụng ta thực hiện trên ví. Thay vì mở nhiều tài khoản ở các ngân hàng khác nhau, ta chỉ cần mở một tài khoản duy nhất trên blockchain, đó là địa chỉ.

Mọi giao dịch chuyển tiền được xác nhận trên blockchain gần như theo thời gian thực, giúp ta khỏi chờ đối soát cuối ngày.

Với blockchain, ta có thể gộp dịch vụ ví của các ngân hàng khác nhau thành một dịch vụ toàn cầu.
