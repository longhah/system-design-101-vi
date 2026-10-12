---
title: 'Chiến lược Retry khi hệ thống gặp lỗi'
description: 'Khám phá các chiến lược retry để xử lý lỗi tạm thời trong hệ thống phân tán.'
image: "https://assets.bytebytego.com/diagrams/0229-how-do-we-retry-on-failures.png"
createdAt: "2024-02-23"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "distributed systems"
  - "retry strategies"
---

![](https://assets.bytebytego.com/diagrams/0229-how-do-we-retry-on-failures.png)

Trong hệ thống phân tán và ứng dụng mạng, chiến lược retry rất quan trọng để xử lý hiệu quả lỗi tạm thời và mạng không ổn định. Sơ đồ cho thấy 4 chiến lược retry phổ biến.

## Linear Backoff

Linear backoff là chờ một khoảng thời gian cố định tăng dần giữa các lần thử lại.

*   **Ưu điểm**: Đơn giản để triển khai và hiểu.

*   **Nhược điểm**: Có thể không lý tưởng khi tải cao hoặc môi trường đồng thời cao vì có thể dẫn đến tranh chấp tài nguyên hoặc "retry storm".

## Linear Jitter Backoff

Linear jitter backoff điều chỉnh chiến lược linear backoff bằng cách thêm tính ngẫu nhiên vào khoảng thời gian retry. Chiến lược này vẫn tăng độ trễ tuyến tính nhưng thêm "jitter" ngẫu nhiên vào mỗi khoảng.

*   **Ưu điểm**: Tính ngẫu nhiên giúp rải các lần retry theo thời gian, giảm khả năng retry đồng bộ giữa các instance.

*   **Nhược điểm**: Dù tốt hơn linear backoff đơn giản, chiến lược này vẫn có thể gây vấn đề retry đồng bộ vì khoảng cơ sở chỉ tăng tuyến tính.

## Exponential Backoff

Exponential backoff là tăng độ trễ giữa các lần retry theo cấp số nhân. Khoảng thời gian có thể bắt đầu từ 1 giây, rồi tăng lên 2 giây, 4 giây, 8 giây, v.v., thường đến một độ trễ tối đa. Cách này giãn cách các lần retry mạnh tay hơn linear backoff.

*   **Ưu điểm**: Giảm đáng kể tải lên hệ thống và khả năng va chạm hoặc chồng lấn giữa các lần retry, phù hợp với môi trường tải cao.

*   **Nhược điểm**: Trong các tình huống retry nhanh có thể giải quyết vấn đề, cách này có thể trì hoãn việc giải quyết một cách không cần thiết.

## Exponential Jitter Backoff

Exponential jitter backoff kết hợp exponential backoff với tính ngẫu nhiên. Sau mỗi lần retry, khoảng backoff tăng theo cấp số nhân, rồi áp dụng jitter ngẫu nhiên. Jitter có thể cộng (thêm một lượng ngẫu nhiên vào độ trễ luỹ thừa) hoặc nhân (nhân độ trễ luỹ thừa với một hệ số ngẫu nhiên).

*   **Ưu điểm**: Có mọi lợi ích của exponential backoff, cùng lợi thế giảm va chạm retry hơn nữa nhờ jitter.

*   **Nhược điểm**: Tính ngẫu nhiên đôi khi gây ra độ trễ dài hơn cần thiết, nhất là khi jitter lớn.
