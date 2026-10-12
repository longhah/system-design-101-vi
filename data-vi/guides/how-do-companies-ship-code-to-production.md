---
title: 'Các công ty đưa code lên Production như thế nào?'
description: 'Khám phá quy trình các công ty dùng để đưa code lên production hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0334-ship-to-prod.png"
createdAt: "2024-03-15"
draft: false
categories:
  - devtools-productivity
tags:
  - software-engineering
  - deployment
---

![](https://assets.bytebytego.com/diagrams/0334-ship-to-prod.png)

Sơ đồ dưới đây minh hoạ quy trình điển hình.

Bước 1: Quy trình bắt đầu bằng việc product owner tạo user story dựa trên yêu cầu.

Bước 2: Nhóm dev lấy các user story từ backlog và đưa vào sprint cho chu kỳ phát triển hai tuần.

Bước 3: Lập trình viên commit mã nguồn vào kho code Git.

Bước 4: Một bản build được kích hoạt trong Jenkins. Mã nguồn phải qua unit test, ngưỡng độ phủ code và các cổng (gate) trong SonarQube.

Bước 5: Khi build thành công, bản build được lưu trong artifactory. Sau đó bản build được triển khai vào môi trường dev.

Bước 6: Có thể có nhiều nhóm dev làm các tính năng khác nhau. Các tính năng cần được kiểm thử độc lập, nên được triển khai lên QA1 và QA2.

Bước 7: Nhóm QA nhận các môi trường QA mới và thực hiện kiểm thử QA, kiểm thử hồi quy và kiểm thử hiệu năng.

Bước 8: Khi các bản build QA qua xác minh của nhóm QA, chúng được triển khai lên môi trường UAT.

Bước 9: Nếu kiểm thử UAT thành công, các bản build trở thành release candidate và sẽ được triển khai lên môi trường production theo lịch.

Bước 10: Nhóm SRE (Site Reliability Engineering) chịu trách nhiệm giám sát production.
