---
title: 'Thanh toán ACH hoạt động thế nào?'
description: 'Tìm hiểu cách thanh toán ACH hoạt động tại Mỹ, bao gồm cả chuyển lương trực tiếp.'
image: "https://assets.bytebytego.com/diagrams/0067-how-does-ach-payment-work.png"
createdAt: "2024-03-14"
draft: false
categories:
  - payment-and-fintech
tags:
  - ACH
  - Payments
---

![](https://assets.bytebytego.com/diagrams/0067-how-does-ach-payment-work.png)

Ta có biết mình được trả lương như thế nào không? Ở Mỹ, các công ty công nghệ thường trả lương qua Automatic Clearing House (**ACH**).

ACH xử lý các giao dịch bán lẻ và là một phần của hệ thống thanh toán bán lẻ Mỹ. Nó xử lý giao dịch theo **lô (batch)**, không theo thời gian thực. Sơ đồ trên cho thấy cách chuyển lương trực tiếp qua ACH hoạt động.

### Chuyển lương trực tiếp qua ACH hoạt động thế nào

*   Bước 0: Trước khi có thể dùng mạng ACH, bên khởi tạo giao dịch cần mở tài khoản tại một ngân hàng thương mại, vì chỉ ngân hàng mới được phép khởi tạo giao dịch ACH trực tiếp. Ngân hàng này gọi là ODFI (Originating Depository Financial Institution). Sau đó, bên nhận giao dịch cần uỷ quyền cho bên khởi tạo thực hiện một số loại giao dịch nhất định.

*   Bước 1: Công ty khởi tạo phát sinh các giao dịch trả lương. Các giao dịch này được gửi đến bên xử lý thứ ba như Gusto. Bên xử lý thứ ba hỗ trợ các dịch vụ liên quan đến ACH như tạo file ACH, v.v.

*   Bước 2: Bên xử lý thứ ba tạo file ACH thay mặt bên khởi tạo. Các file này được tải lên một SFTP do ODFI thiết lập. Việc này phải hoàn tất trước 19h theo quy định của ngân hàng ODFI.

*   Bước 3: Sau giờ làm việc buổi tối, ngân hàng ODFI chuyển tiếp các file ACH đến nhà điều hành ACH để thanh toán bù trừ và quyết toán. Có hai nhà điều hành ACH: một là Federal Reserve (FedACH), hai là EPN (Electronic Payment Network – do một công ty tư nhân vận hành).

*   Bước 4: Các file ACH được xử lý vào khoảng nửa đêm và trở nên khả dụng cho ngân hàng nhận RDFI (Receiving Depository Financial Institution).

*   Bước 5: RDFI thao tác trên tài khoản ngân hàng của bên nhận theo chỉ dẫn trong các file ACH. Trong ví dụ của chúng ta, bên nhận được nhận $100 từ bên khởi tạo. Việc này diễn ra khi RDFI mở cửa vào 6h sáng hôm sau.

ACH là hệ thống quyết toán theo ngày kế tiếp. Nghĩa là giao dịch gửi trước 19h một ngày sẽ đến vào sáng hôm sau.

Từ năm 2018, ta có thể chọn Same Day ACH để tiền được chuyển trong cùng ngày làm việc.
