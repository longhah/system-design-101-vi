---
title: 'Change Data Capture: Chìa khoá tận dụng dữ liệu thời gian thực'
description: 'Tìm hiểu cách Change Data Capture (CDC) giúp tận dụng dữ liệu thời gian thực.'
image: "https://assets.bytebytego.com/diagrams/0133-change-data-capture-key-to-leverage-real-time-data.png"
createdAt: "2024-02-11"
draft: false
categories:
  - database-and-storage
tags:
  - "Data Streaming"
  - "Data Synchronization"
---

![](https://assets.bytebytego.com/diagrams/0133-change-data-capture-key-to-leverage-real-time-data.png)

90% dữ liệu của thế giới được tạo ra trong hai năm qua và tốc độ tăng trưởng này sẽ còn nhanh hơn.

Tuy nhiên, thách thức lớn nhất là tận dụng dữ liệu này theo thời gian thực. Dữ liệu thay đổi liên tục khiến cơ sở dữ liệu, data lake và data warehouse bị lệch đồng bộ.

CDC (Change Data Capture) có thể giúp bạn vượt qua thách thức này.

CDC nhận diện và ghi nhận các thay đổi trong cơ sở dữ liệu, cho phép bạn sao chép và đồng bộ dữ liệu giữa nhiều hệ thống.

## Change Data Capture hoạt động thế nào

Vậy Change Data Capture hoạt động ra sao? Dưới đây là các bước:

1. Thay đổi dữ liệu: Một thay đổi được thực hiện trên dữ liệu của cơ sở dữ liệu nguồn. Đó có thể là thao tác insert, update hoặc delete trên bảng.

2. Ghi nhận thay đổi: Công cụ CDC theo dõi transaction log của cơ sở dữ liệu để ghi nhận các thay đổi. Nó dùng source connector để kết nối với cơ sở dữ liệu và đọc log.

3. Xử lý thay đổi: Các thay đổi được ghi nhận sẽ được xử lý và chuyển sang định dạng phù hợp với các hệ thống hạ nguồn.

4. Lan truyền thay đổi: Các thay đổi đã xử lý được publish lên hàng đợi tin nhắn và lan truyền đến các hệ thống đích, như data warehouse, nền tảng phân tích, distributed cache như Redis, v.v.

5. Tích hợp thời gian thực: Công cụ CDC dùng sink connector để tiêu thụ log và cập nhật các hệ thống đích. Các thay đổi được nhận theo thời gian thực, cho phép phân tích dữ liệu và ra quyết định không xung đột.

Người dùng chỉ cần lo bước 1, các bước còn lại đều trong suốt.

Một giải pháp CDC phổ biến dùng Debezium với Kafka Connect để stream thay đổi dữ liệu từ nguồn đến hệ thống đích, dùng Kafka làm broker. Debezium có connector cho hầu hết cơ sở dữ liệu như MySQL, PostgreSQL, Oracle, v.v.
