---
title: 'Thiết kế sàn giao dịch chứng khoán'
description: 'Khám phá thiết kế của sàn giao dịch chứng khoán và các thành phần chính.'
image: "https://assets.bytebytego.com/diagrams/0344-stock-exchange.png"
createdAt: "2024-03-11"
draft: false
categories:
  - how-it-works
tags:
  - "System Design"
  - "Trading Systems"
---

![](https://assets.bytebytego.com/diagrams/0344-stock-exchange.png)

Hãy lần theo vòng đời của một lệnh qua các thành phần trong sơ đồ để thấy các mảnh ghép khớp nhau thế nào.

Trước tiên, ta theo dõi lệnh qua luồng giao dịch. Đây là đường găng với yêu cầu độ trễ nghiêm ngặt. Mọi thứ trong luồng phải diễn ra nhanh:

### Bước 1: Khách hàng đặt lệnh qua ứng dụng web hoặc di động của công ty môi giới.

### Bước 2: Công ty môi giới gửi lệnh đến sàn.

### Bước 3: Lệnh vào sàn qua client gateway. Client gateway thực hiện các chức năng gác cổng cơ bản như kiểm tra đầu vào, giới hạn tần suất, xác thực, chuẩn hoá, v.v. Sau đó client gateway chuyển lệnh đến order manager.

### Bước 4 - 5: Order manager kiểm tra rủi ro dựa trên các quy tắc do risk manager đặt ra.

### Bước 6: Sau khi qua kiểm tra rủi ro, order manager xác minh ví có đủ tiền cho lệnh.

### Bước 7 - 9: Lệnh được gửi đến matching engine. Khi tìm được cặp khớp, matching engine phát ra hai lệnh khớp (execution), mỗi bên mua và bán một cái. Để đảm bảo kết quả khớp lệnh mang tính xác định khi phát lại, cả lệnh và execution đều được đánh số thứ tự.

### Bước 10 - 14: Các execution được trả về cho khách hàng.

Lưu ý luồng giao dịch (bước 1 đến 14) nằm trên đường găng, còn luồng dữ liệu thị trường và luồng báo cáo thì không. Chúng có yêu cầu độ trễ khác nhau.
