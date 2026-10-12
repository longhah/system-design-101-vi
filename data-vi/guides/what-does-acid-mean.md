---
title: 'ACID có nghĩa là gì?'
description: 'Hiểu các thuộc tính ACID của giao dịch cơ sở dữ liệu.'
image: "https://assets.bytebytego.com/diagrams/0407-what-does-acid-mean.png"
createdAt: "2024-03-12"
draft: false
categories:
  - database-and-storage
tags:
  - "Databases"
  - "ACID"
---

Sơ đồ trên giải thích ý nghĩa của ACID trong ngữ cảnh giao dịch cơ sở dữ liệu.

![](https://assets.bytebytego.com/diagrams/0407-what-does-acid-mean.png)

## Atomicity (Tính nguyên tử)

Các thao tác ghi trong một giao dịch được thực thi cùng lúc và không thể chia thành các phần nhỏ hơn. Nếu xảy ra lỗi khi thực thi giao dịch, các thao tác ghi trong giao dịch đó bị rollback.

Vậy nên atomicity nghĩa là "tất cả hoặc không gì cả".

## Consistency (Tính nhất quán)

Khác với "consistency" trong định lý CAP (mọi lần đọc đều nhận bản ghi mới nhất hoặc nhận lỗi), ở đây consistency nghĩa là bảo toàn các bất biến của cơ sở dữ liệu. Mọi dữ liệu do một giao dịch ghi ra phải hợp lệ theo tất cả quy tắc đã định và giữ cơ sở dữ liệu ở trạng thái tốt.

## Isolation (Tính cô lập)

Khi có các thao tác ghi đồng thời từ hai giao dịch khác nhau, hai giao dịch này được cô lập với nhau. Mức isolation nghiêm ngặt nhất là "serializability", trong đó mỗi giao dịch hành xử như thể nó là giao dịch duy nhất đang chạy trong cơ sở dữ liệu. Tuy nhiên, điều này khó triển khai trong thực tế nên chúng ta thường dùng mức isolation lỏng hơn.

## Durability (Tính bền vững)

Dữ liệu được lưu bền sau khi giao dịch commit, kể cả khi hệ thống gặp sự cố. Trong hệ phân tán, điều này nghĩa là dữ liệu được sao chép sang một số node khác.
