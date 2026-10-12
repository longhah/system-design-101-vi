---
title: 'Sự chuyển dịch mô hình: Tỷ lệ developer trên tester'
description: 'Khám phá sự chuyển dịch mô hình về tỷ lệ developer trên tester qua các năm.'
image: "https://assets.bytebytego.com/diagrams/0170-dev-tester-ratio.png"
createdAt: "2024-02-21"
draft: false
categories:
  - devops-cicd
tags:
  - "Software Testing"
  - "DevOps"
---

![](https://assets.bytebytego.com/diagrams/0170-dev-tester-ratio.png)

Bài viết này lấy cảm hứng từ bài "The Paradigm Shifts with Different Dev:Test Ratios" của [Carlos Arguelles](https://www.linkedin.com/in/ACoAAABj60kByWwNDRyWLdeCCmaKZYUHd4LynqQ). Tôi rất khuyến khích bạn đọc bài gốc [tại đây](https://lnkd.in/ehbZzZck).

## Tỷ lệ 1:1 (~1997)

Phần mềm từng được ghi ra đĩa CD vật lý và giao đến khách hàng. Quy trình phát triển theo kiểu waterfall, các bản build phải được chứng nhận, và các phiên bản được phát hành khoảng ba năm một lần.

Nếu bạn có một bug, bug đó sẽ tồn tại mãi mãi. Phải nhiều năm sau, các công ty mới bổ sung khả năng để phần mềm ping internet tìm bản cập nhật và tự động cài đặt chúng.

## Tỷ lệ 10:1 (~2009)

Khoảng năm 2009, tốc độ đưa bản phát hành lên production tăng đáng kể. Các bản patch có thể được cài trong vài tuần, và phong trào agile cùng phát triển theo hướng lặp đã thay đổi quy trình phát triển.

Ví dụ, ở Amazon, các web service chủ yếu do developer phát triển và kiểm thử. Họ cũng chịu trách nhiệm xử lý các vấn đề trên production, và nguồn lực kiểm thử bị kéo căng (tỷ lệ 10:1).

## Tỷ lệ 100:1 (~2020)

Khoảng năm 2015, các công ty công nghệ lớn như Google và Microsoft đã bỏ các chức danh SDET hoặc SETI, và Amazon giảm tốc việc tuyển SDET.

Nhưng điều này sẽ hoạt động thế nào với các công ty công nghệ lớn về mặt kiểm thử?

Thứ nhất, khía cạnh kiểm thử của phần mềm đã chuyển sang các công cụ kiểm thử được chuẩn hoá, có khả năng mở rộng cao. Những công cụ này đã được developer áp dụng rộng rãi để xây dựng các bài kiểm thử tự động của riêng họ.

Thứ hai, kiến thức kiểm thử được truyền bá qua giáo dục và tư vấn.

Kết hợp lại, những yếu tố này đã tạo điều kiện cho sự chuyển đổi mượt mà sang tỷ lệ kiểm thử 100:1 như chúng ta thấy ngày nay.
