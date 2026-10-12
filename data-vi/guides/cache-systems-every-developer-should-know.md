---
title: 'Các hệ thống cache mọi lập trình viên nên biết'
description: 'Khám phá các tầng caching thiết yếu để lập trình viên tối ưu hiệu năng.'
image: "https://assets.bytebytego.com/diagrams/0418-cache-systems-every-developer-should-know.jpeg"
createdAt: "2024-02-20"
draft: false
categories:
  - caching-performance
tags:
  - Caching
  - Performance
---

![](https://assets.bytebytego.com/diagrams/0418-cache-systems-every-developer-should-know.jpeg)

Dữ liệu được cache ở khắp nơi, từ phía client đến các hệ thống backend. Hãy xem các tầng caching:

## Các tầng caching

1.  Ứng dụng client: Trình duyệt cache các phản hồi HTTP. Phản hồi từ server chứa chỉ thị caching trong header. Ở các yêu cầu sau, trình duyệt có thể trả dữ liệu cache nếu còn mới.

2.  Content Delivery Network: CDN cache nội dung tĩnh như ảnh, stylesheet và tệp JavaScript. Chúng phục vụ nội dung cache từ vị trí gần người dùng hơn, giảm độ trễ và thời gian tải.

3.  Load Balancer: Một số load balancer cache dữ liệu được yêu cầu thường xuyên. Điều này cho phép trả phản hồi mà không cần đến máy chủ backend, giảm tải và thời gian phản hồi.

4.  Message Broker: Các hệ thống như Kafka có thể cache tin nhắn trên đĩa theo chính sách lưu giữ (retention). Consumer sau đó kéo tin nhắn theo lịch riêng của mình.

5.  Dịch vụ: Từng dịch vụ thường dùng caching để tăng tốc truy xuất dữ liệu, kiểm tra cache trong bộ nhớ trước khi truy vấn cơ sở dữ liệu. Dịch vụ cũng có thể dùng cache đĩa cho tập dữ liệu lớn hơn.

6.  Distributed Cache: Các hệ thống như Redis cache cặp key-value giữa các dịch vụ, cho khả năng đọc/ghi nhanh hơn cơ sở dữ liệu truyền thống.

7.  Công cụ tìm kiếm toàn văn: Các nền tảng như Elasticsearch đánh chỉ mục dữ liệu để tìm kiếm văn bản hiệu quả. Chỉ mục này thực chất là một dạng cache, được tối ưu cho truy xuất tìm kiếm văn bản nhanh.

8.  Cơ sở dữ liệu: Có các cơ chế chuyên biệt để tăng hiệu năng, một số trong đó dùng ý tưởng caching:

### Cơ chế caching của cơ sở dữ liệu

*   **Bufferpool:** Đây là cache bên trong cơ sở dữ liệu, giữ bản sao của các data page. Nó cho phép đọc và ghi nhanh vào bộ nhớ tạm trong RAM, giảm nhu cầu truy cập dữ liệu từ đĩa.

*   **Materialized View:** Chúng giống cache ở chỗ lưu kết quả của các truy vấn tốn kém tính toán. Cơ sở dữ liệu có thể trả nhanh các kết quả tính sẵn này thay vì tính lại.
