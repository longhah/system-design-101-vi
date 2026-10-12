---
title: 'Push vs Pull trong hệ thống thu thập metrics'
description: 'Khám phá mô hình push và pull trong các hệ thống thu thập metrics.'
image: "https://assets.bytebytego.com/diagrams/0274-metrics-push-pull.png"
createdAt: "2024-02-22"
draft: false
categories:
  - devops-cicd
tags:
  - "metrics"
  - "monitoring"
---

[![](https://assets.bytebytego.com/diagrams/0274-metrics-push-pull.png)](https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fbucketeer-e05bbc84-baa3-437e-9518-adb32be77984.s3.amazonaws.com%2Fpublic%2Fimages%2F197e300b-7e29-40b4-ac0e-8e9280133bf0_1514x1999.png)

Có hai cách thu thập dữ liệu metrics: pull hoặc push. Đây là một cuộc tranh luận thường xuyên về việc cách nào tốt hơn và không có câu trả lời rõ ràng. Trong bài này, chúng ta sẽ xem xét mô hình pull.

Hình 1 mô tả việc thu thập dữ liệu với mô hình pull qua HTTP. Chúng ta có các metrics collector chuyên dụng, định kỳ pull giá trị metrics từ các ứng dụng đang chạy.

Với cách này, metrics collector cần biết danh sách đầy đủ các service endpoint để pull dữ liệu từ đó. Một cách đơn giản là dùng file để lưu thông tin DNS/IP của mọi service endpoint trên các server "metrics collector". Ý tưởng thì đơn giản, nhưng cách này khó duy trì trong môi trường quy mô lớn, nơi server được thêm vào hoặc loại bỏ thường xuyên, và chúng ta muốn đảm bảo metrics collector không bỏ sót việc thu thập metrics từ bất kỳ server mới nào.

Tin tốt là chúng ta có một giải pháp đáng tin cậy, có khả năng mở rộng và dễ bảo trì thông qua Service Discovery, được cung cấp bởi Kubernetes, Zookeeper, v.v., trong đó các service đăng ký tính khả dụng của mình và metrics collector có thể được thành phần Service Discovery thông báo mỗi khi danh sách service endpoint thay đổi. Service discovery chứa các quy tắc cấu hình về thời điểm và vị trí thu thập metrics như trong Hình 2.

Hình 3 giải thích chi tiết mô hình pull.

### Chi tiết mô hình Pull

*   Metrics collector lấy metadata cấu hình của các service endpoint từ Service Discovery. Metadata bao gồm khoảng thời gian pull, địa chỉ IP, tham số timeout và retry, v.v.

*   Metrics collector pull dữ liệu metrics qua một HTTP endpoint định trước (ví dụ /metrics). Để expose endpoint này, thường cần thêm một client library vào service. Trong Hình 3, service đó là Web Servers.

*   Tuỳ chọn, metrics collector đăng ký thông báo sự kiện thay đổi với Service Discovery để nhận cập nhật mỗi khi service endpoint thay đổi. Hoặc, metrics collector có thể định kỳ poll để phát hiện thay đổi endpoint.
