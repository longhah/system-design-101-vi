---
title: 'Chọn cơ sở dữ liệu phù hợp để thu thập metric'
description: 'Hướng dẫn chọn cơ sở dữ liệu phù hợp cho hệ thống thu thập metric.'
image: "https://assets.bytebytego.com/diagrams/0273-metrics-access-pattern.jpg"
createdAt: "2024-02-23"
draft: false
categories:
  - devops-cicd
tags:
  - "databases"
  - "metrics"
---

![](https://assets.bytebytego.com/diagrams/0273-metrics-access-pattern.jpg)

Nên dùng cơ sở dữ liệu nào cho **hệ thống thu thập metric**? Đây là một trong những câu hỏi quan trọng nhất cần giải quyết trong phỏng vấn thiết kế hệ thống.

## Mẫu truy cập dữ liệu

Như trong sơ đồ, mỗi nhãn trên trục y biểu diễn một time series (được định danh duy nhất bởi tên và nhãn), còn trục x biểu diễn thời gian.

Tải ghi rất nặng. Như bạn thấy, có thể có nhiều điểm dữ liệu time-series được ghi tại bất kỳ thời điểm nào. Mỗi ngày có hàng triệu metric vận hành được ghi, và nhiều metric được thu thập ở tần suất cao, nên lưu lượng chắc chắn thiên về ghi.

Đồng thời, tải đọc thì đột biến. Cả dịch vụ trực quan hoá lẫn dịch vụ cảnh báo đều gửi truy vấn đến cơ sở dữ liệu, và tuỳ vào mẫu truy cập của biểu đồ và cảnh báo, khối lượng đọc có thể tăng vọt.

## Chọn cơ sở dữ liệu phù hợp

Hệ thống lưu trữ dữ liệu là trái tim của thiết kế. Không nên tự xây hệ thống lưu trữ hoặc dùng hệ thống lưu trữ đa dụng (MySQL) cho việc này.

Về lý thuyết, cơ sở dữ liệu đa dụng có thể hỗ trợ dữ liệu time-series, nhưng sẽ cần tinh chỉnh ở mức chuyên gia để chạy được ở quy mô của ta. Cụ thể, cơ sở dữ liệu quan hệ không được tối ưu cho các thao tác thường làm trên dữ liệu time-series. Ví dụ, tính trung bình trượt trong cửa sổ thời gian cần SQL phức tạp và khó đọc (có ví dụ trong phần đào sâu). Ngoài ra, để hỗ trợ gắn thẻ/nhãn dữ liệu, ta cần thêm chỉ mục cho mỗi thẻ. Hơn nữa, cơ sở dữ liệu quan hệ đa dụng hoạt động không tốt dưới tải ghi nặng liên tục. Ở quy mô của ta, ta sẽ phải tốn nhiều công sức tinh chỉnh cơ sở dữ liệu, và dù vậy nó vẫn có thể không hiệu quả.

Còn NoSQL thì sao? Về lý thuyết, một số cơ sở dữ liệu NoSQL trên thị trường có thể xử lý dữ liệu time-series hiệu quả. Ví dụ, Cassandra và Bigtable đều có thể dùng cho dữ liệu time series. Tuy nhiên, điều này đòi hỏi hiểu sâu cách hoạt động nội bộ của từng NoSQL để thiết kế schema có khả năng mở rộng cho việc lưu và truy vấn time-series hiệu quả. Khi đã có sẵn các cơ sở dữ liệu time-series cấp công nghiệp, việc dùng cơ sở dữ liệu NoSQL đa dụng không còn hấp dẫn.
