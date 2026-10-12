---
title: 'Ứng dụng 12 yếu tố (12-Factor App)'
description: 'Các thực hành tốt nhất để xây dựng ứng dụng hiện đại, có khả năng mở rộng và đáng tin cậy.'
image: "https://assets.bytebytego.com/diagrams/0028-12-factor-app.png"
createdAt: "2024-02-21"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Application Architecture"
  - "Best Practices"
---

![](https://assets.bytebytego.com/diagrams/0028-12-factor-app.png)

"12 Factor App" đưa ra một bộ thực hành tốt nhất để xây dựng các ứng dụng phần mềm hiện đại. Tuân theo 12 nguyên tắc này có thể giúp developer và các đội xây dựng ứng dụng đáng tin cậy, có khả năng mở rộng và dễ quản lý.

Dưới đây là tổng quan ngắn về từng nguyên tắc:

## I. Codebase

Có một nơi để lưu toàn bộ code của bạn, và quản lý nó bằng version control như Git.

## II. Dependencies

Liệt kê mọi thứ ứng dụng của bạn cần để hoạt động đúng, và đảm bảo chúng dễ cài đặt.

## III. Config

Giữ các thiết lập quan trọng như thông tin đăng nhập database tách biệt khỏi code, để bạn có thể thay đổi chúng mà không phải viết lại code.

## IV. Backing Services

Dùng các service khác (như database hay payment processor) như những thành phần riêng biệt mà ứng dụng của bạn kết nối tới.

## V. Build, Release, Run

Phân biệt rõ ràng giữa việc chuẩn bị ứng dụng, phát hành nó và chạy nó trên production.

## VI. Processes

Thiết kế ứng dụng sao cho mỗi phần không phụ thuộc vào một máy tính hay bộ nhớ cụ thể. Nó giống như làm các khối LEGO khớp với nhau.

## VII. Port Binding

Cho phép ứng dụng của bạn được truy cập qua một cổng mạng, và đảm bảo nó không lưu thông tin quan trọng trên một máy tính duy nhất.

## VIII. Concurrency

Làm cho ứng dụng của bạn có thể xử lý nhiều việc hơn bằng cách thêm nhiều bản sao của cùng một thứ, giống như thuê thêm nhân viên cho một nhà hàng đông khách.

## IX. Disposability

Ứng dụng của bạn nên khởi động nhanh và tắt một cách êm ái, giống như tắt công tắc đèn thay vì giật phăng dây nguồn.

## X. Dev/Prod Parity

Đảm bảo rằng môi trường bạn dùng để phát triển ứng dụng rất giống với môi trường production, để tránh bất ngờ.

## XI. Logs

Lưu lại bản ghi những gì xảy ra trong ứng dụng để bạn có thể hiểu và sửa vấn đề, giống như một cuốn nhật ký cho phần mềm của bạn.

## XII. Admin Processes

Chạy các tác vụ đặc biệt tách biệt khỏi ứng dụng, giống như làm việc bảo trì trong xưởng thay vì ngay trên sàn nhà máy.
