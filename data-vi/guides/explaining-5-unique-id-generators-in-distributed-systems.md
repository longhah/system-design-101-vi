---
title: 'Giải thích 5 bộ sinh ID duy nhất'
description: 'Khám phá 5 bộ sinh ID duy nhất cùng ưu nhược điểm trong hệ thống phân tán.'
image: "https://assets.bytebytego.com/diagrams/0006-explaining-5-unique-id-generators-in-distributed-systems.png"
createdAt: "2024-02-22"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - Distributed Systems
  - Unique IDs
---

![](https://assets.bytebytego.com/diagrams/0006-explaining-5-unique-id-generators-in-distributed-systems.png)

Sơ đồ dưới đây cho thấy cách chúng hoạt động. Mỗi bộ sinh ID có ưu và nhược điểm riêng.

## UUID

UUID có 128 bit. Nó đơn giản để sinh và không cần gọi dịch vụ khác. Tuy nhiên, nó không tuần tự và kém hiệu quả cho việc đánh chỉ mục cơ sở dữ liệu. Ngoài ra, UUID không đảm bảo tính duy nhất toàn cục. Ta cần cẩn thận với xung đột ID (dù khả năng xảy ra rất nhỏ).

## Snowflake

Quá trình sinh ID của Snowflake gồm nhiều thành phần: timestamp, machine ID và số thứ tự. Bit đầu tiên không dùng để đảm bảo ID luôn dương. Bộ sinh này không cần giao tiếp với bộ sinh ID qua mạng nên nhanh và có khả năng mở rộng.

Các cách triển khai Snowflake khác nhau. Ví dụ, ID trung tâm dữ liệu có thể được thêm vào thành phần "MachineID" để đảm bảo tính duy nhất toàn cục.

## DB auto-increment

Hầu hết sản phẩm cơ sở dữ liệu đều có cột định danh tự tăng. Vì điều này được cơ sở dữ liệu hỗ trợ, ta có thể tận dụng quản lý giao dịch của nó để xử lý các truy cập đồng thời tới bộ sinh ID. Điều này đảm bảo tính duy nhất trong một bảng. Tuy nhiên, nó liên quan đến giao tiếp mạng và có thể để lộ dữ liệu kinh doanh nhạy cảm ra bên ngoài. Ví dụ, nếu dùng làm ID người dùng, đối thủ cạnh tranh sẽ ước lượng được tổng số người dùng đã đăng ký trên website của ta.

## DB segment

Cách khác là lấy ID từ cơ sở dữ liệu theo lô và cache chúng trong các ID server, mỗi ID server xử lý một đoạn ID. Cách này giảm đáng kể áp lực I/O lên cơ sở dữ liệu.

## Redis

Ta cũng có thể dùng cặp key-value của Redis để sinh ID duy nhất. Redis lưu dữ liệu trong bộ nhớ nên cách này cho hiệu năng tốt hơn cơ sở dữ liệu.
