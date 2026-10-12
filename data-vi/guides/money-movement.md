---
title: 'Dòng chảy của tiền'
description: 'Hiểu về dòng chảy của tiền trong các giao dịch trực tuyến.'
image: "https://assets.bytebytego.com/diagrams/0127-buy-something-money-movement.jpg"
createdAt: "2024-03-06"
draft: false
categories:
  - payment-and-fintech
tags:
  - "Payments"
  - "Fintech"
---

Một bức hình đáng giá hơn ngàn lời nói. Đây là những gì diễn ra ở hậu trường khi bạn mua một sản phẩm bằng Paypal/thẻ ngân hàng.

![](https://assets.bytebytego.com/diagrams/0127-buy-something-money-movement.jpg)

Để hiểu điều này, ta cần nắm hai khái niệm: **bù trừ (clearing) & tất toán (settlement)**. Bù trừ là quá trình tính toán xem ai phải trả cho ai bao nhiêu tiền; còn tất toán là quá trình tiền thật di chuyển giữa các tài khoản dự trữ tại ngân hàng tất toán.

Giả sử Bob muốn mua một cuốn sách SDI từ cửa hàng của Claire trên Amazon.

### Luồng thanh toán vào (Bob trả tiền cho Amazon):

*   Bob mua sách trên Amazon bằng Paypal.

*   Amazon gửi yêu cầu chuyển tiền tới Paypal.

*   Vì token thanh toán của thẻ ghi nợ của Bob được lưu trong Paypal, Paypal có thể thay mặt Bob chuyển tiền vào tài khoản ngân hàng của Amazon tại Ngân hàng A.

*   Cả Ngân hàng A và Ngân hàng B đều gửi bảng sao kê giao dịch tới tổ chức bù trừ. Việc này làm giảm số giao dịch cần tất toán. Giả sử cuối ngày Ngân hàng A nợ Ngân hàng B 100 USD và Ngân hàng B nợ Ngân hàng A 500 USD. Khi tất toán, vị thế ròng là Ngân hàng B trả cho Ngân hàng A 400 USD.

*   1.5 & 1.6 Tổ chức bù trừ gửi thông tin bù trừ và tất toán tới ngân hàng tất toán. Cả Ngân hàng A và Ngân hàng B đều đã ký gửi tiền trước tại ngân hàng tất toán như khoản dự trữ, nên việc di chuyển tiền thật diễn ra giữa hai tài khoản dự trữ trong ngân hàng tất toán.

### Luồng thanh toán ra (Amazon trả tiền cho người bán: Claire):

*   Amazon thông báo cho người bán (Claire) rằng cô sẽ sớm được thanh toán.

*   Amazon gửi yêu cầu chuyển tiền từ ngân hàng của mình (Ngân hàng A) tới ngân hàng của người bán (Ngân hàng C). Ở đây cả hai ngân hàng đều ghi nhận giao dịch, nhưng không có tiền thật nào được di chuyển.

*   Cả Ngân hàng A và Ngân hàng C đều gửi bảng sao kê giao dịch tới tổ chức bù trừ.

*   2.4 & 2.5 Tổ chức bù trừ gửi thông tin bù trừ và tất toán tới ngân hàng tất toán. Tiền được chuyển từ tài khoản dự trữ của Ngân hàng A sang tài khoản dự trữ của Ngân hàng C.

Lưu ý rằng ta có ba lớp:

*   Lớp giao dịch: nơi các giao dịch mua hàng trực tuyến diễn ra

*   Lớp thanh toán và bù trừ: nơi các chỉ dẫn thanh toán và việc bù trừ ròng giao dịch diễn ra

*   Lớp tất toán: nơi việc di chuyển tiền thật diễn ra

Hai lớp đầu được gọi là luồng thông tin, còn lớp tất toán được gọi là luồng tiền.

Bạn có thể thấy **luồng thông tin và luồng tiền được tách biệt**. Trong luồng thông tin, tiền có vẻ như bị trừ khỏi tài khoản ngân hàng này và cộng vào tài khoản ngân hàng khác, nhưng việc di chuyển tiền thật chỉ diễn ra tại ngân hàng tất toán vào cuối ngày.

Do tính bất đồng bộ của luồng thông tin và luồng tiền, việc đối chiếu (reconciliation) rất quan trọng để đảm bảo tính nhất quán dữ liệu trong các hệ thống dọc theo luồng đó.

Mọi thứ còn thú vị hơn khi Bob muốn mua một cuốn sách ở thị trường Ấn Độ, nơi Bob trả bằng USD nhưng người bán chỉ có thể nhận INR.
