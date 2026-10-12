---
title: 'Đối soát trong thanh toán'
description: 'Khám phá đối soát thanh toán: thách thức, giải pháp và tầm quan trọng.'
image: "https://assets.bytebytego.com/diagrams/0298-payment-reconciliation.jpg"
createdAt: "2024-03-03"
draft: false
categories:
  - payment-and-fintech
tags:
  - "Payment Systems"
  - "Data Reconciliation"
---

![](https://assets.bytebytego.com/diagrams/0298-payment-reconciliation.jpg)

Đối soát (reconciliation) có thể là quy trình đau đớn nhất trong một hệ thống thanh toán. Đó là quá trình so sánh các bản ghi trong những hệ thống khác nhau để đảm bảo các khoản tiền khớp với nhau.

Ví dụ, nếu bạn trả 200$ để mua một chiếc đồng hồ bằng Paypal:

*   Trang thương mại điện tử phải có bản ghi về đơn mua hàng 200$.

*   Phải có một bản ghi giao dịch 200$ trong Paypal (đánh dấu số 2 trong sơ đồ).

*   Ledger phải ghi một khoản debit 200$ cho người mua, và một khoản credit 200$ cho người bán. Đây được gọi là ghi sổ kép (double-entry bookkeeping) (xem bảng dưới đây).

Hãy cùng xem một số điểm đau và cách chúng ta có thể giải quyết chúng:

## Vấn đề 1: Chuẩn hoá dữ liệu

Khi so sánh các bản ghi trong những hệ thống khác nhau, chúng có định dạng khác nhau. Ví dụ, timestamp có thể là "2022/01/01" ở hệ thống này và "Jan 1, 2022" ở hệ thống khác.

### Giải pháp khả thi

Chúng ta có thể thêm một layer để chuyển đổi các định dạng khác nhau về cùng một định dạng.

## Vấn đề 2: Khối lượng dữ liệu khổng lồ

### Giải pháp khả thi

Chúng ta có thể dùng các kỹ thuật xử lý big data để tăng tốc việc so sánh dữ liệu. Nếu cần đối soát gần thời gian thực, dùng một streaming platform như Flink; ngược lại, xử lý batch cuối ngày như Hadoop là đủ.

## Vấn đề 3: Vấn đề thời điểm cắt (cut-off time)

Ví dụ, nếu chúng ta chọn 00:00:00 là thời điểm cắt hàng ngày, một bản ghi được đóng dấu 23:59:55 ở hệ thống nội bộ, nhưng có thể được đóng dấu 00:00:30 ở hệ thống bên ngoài (Paypal), tức là ngày hôm sau. Trong trường hợp này, chúng ta không thể tìm thấy bản ghi đó trong dữ liệu Paypal của ngày hôm nay. Nó gây ra sai lệch.

### Giải pháp khả thi

Chúng ta cần phân loại sai lệch này là "sai lệch tạm thời" và chạy đối soát lại với dữ liệu Paypal của ngày hôm sau. Nếu tìm thấy khớp trong dữ liệu Paypal ngày hôm sau, sai lệch được xoá và không cần hành động gì thêm.

Bạn có thể lập luận rằng nếu hệ thống có exactly-once semantics thì không nên có sai lệch nào. Nhưng sự thật là có quá nhiều chỗ có thể sai. Có một hệ thống đối soát luôn là điều cần thiết. Nó giống như có một tấm lưới an toàn giúp bạn ngủ ngon vào ban đêm.
