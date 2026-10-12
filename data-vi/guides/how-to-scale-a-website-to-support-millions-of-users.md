---
title: 'Mở rộng website để phục vụ hàng triệu người dùng'
description: 'Tìm hiểu cách mở rộng kiến trúc website để phục vụ hàng triệu người dùng.'
image: "https://assets.bytebytego.com/diagrams/0322-scale-to-million.jpg"
createdAt: "2024-02-07"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - scalability
  - architecture
---

![](https://assets.bytebytego.com/diagrams/0322-scale-to-million.jpg)

Sơ đồ dưới đây minh họa quá trình tiến hóa của một website thương mại điện tử đơn giản. Nó đi từ thiết kế nguyên khối (monolith) trên một server duy nhất, đến kiến trúc hướng dịch vụ/microservice.

Giả sử ta có hai service: inventory service (xử lý mô tả sản phẩm và quản lý tồn kho) và user service (xử lý thông tin người dùng, đăng ký, đăng nhập, v.v.).

## Bước 1

Khi lượng người dùng tăng lên, một application server duy nhất không còn xử lý nổi lưu lượng nữa. Ta tách application server và database server ra thành hai server riêng biệt.

## Bước 2

Kinh doanh tiếp tục phát triển, và một application server duy nhất không còn đủ nữa. Vì vậy ta triển khai một cluster gồm nhiều application server.

## Bước 3

Giờ đây các request đến phải được định tuyến tới nhiều application server, làm sao để đảm bảo mỗi server nhận tải đều nhau? Load balancer giải quyết việc này rất tốt.

## Bước 4

Khi kinh doanh tiếp tục tăng trưởng, cơ sở dữ liệu có thể trở thành điểm nghẽn. Để giảm thiểu điều này, ta tách thao tác đọc và ghi theo hướng các truy vấn đọc thường xuyên sẽ đi tới read replica. Với cách thiết lập này, thông lượng ghi vào cơ sở dữ liệu có thể tăng lên đáng kể.

## Bước 5

Giả sử kinh doanh vẫn tiếp tục phát triển. Một cơ sở dữ liệu duy nhất không thể xử lý tải của cả bảng inventory lẫn bảng user. Ta có một vài lựa chọn:

*   **Phân vùng dọc (Vertical partition).** Tăng thêm sức mạnh (CPU, RAM, v.v.) cho server cơ sở dữ liệu. Cách này có giới hạn cứng.
*   **Phân vùng ngang (Horizontal partition)** bằng cách thêm nhiều server cơ sở dữ liệu.
*   Thêm một lớp cache để giảm tải các request đọc.

## Bước 6

Giờ ta có thể module hóa các chức năng thành những service khác nhau. Kiến trúc trở thành hướng dịch vụ / microservice.
