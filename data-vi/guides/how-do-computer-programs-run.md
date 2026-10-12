---
title: 'Chương trình máy tính chạy như thế nào?'
description: 'Khám phá luồng thực thi của chương trình máy tính từ đầu đến cuối.'
image: "https://assets.bytebytego.com/diagrams/0218-how-do-computer-programs-run.png"
createdAt: "2024-03-10"
draft: false
categories:
  - software-architecture
tags:
  - operating-systems
  - execution
---

![](https://assets.bytebytego.com/diagrams/0218-how-do-computer-programs-run.png)

Sơ đồ cho thấy các bước.

## Tương tác người dùng và khởi tạo lệnh

Bằng cách nhấp đúp vào chương trình, người dùng ra lệnh cho hệ điều hành khởi chạy một ứng dụng qua giao diện đồ hoạ.

## Tải trước chương trình

Khi yêu cầu thực thi được khởi tạo, hệ điều hành trước tiên lấy tệp thực thi của chương trình.

Hệ điều hành định vị tệp này qua hệ thống tệp và nạp nó vào bộ nhớ để chuẩn bị thực thi.

## Phân giải và nạp phụ thuộc

Hầu hết ứng dụng hiện đại dựa vào một số thư viện dùng chung, như thư viện liên kết động (DLL).

## Cấp phát không gian bộ nhớ

Hệ điều hành chịu trách nhiệm cấp phát không gian trong bộ nhớ.

## Khởi tạo môi trường chạy

Sau khi cấp phát bộ nhớ, hệ điều hành và môi trường thực thi (ví dụ JVM của Java hoặc .NET Framework) sẽ khởi tạo các tài nguyên cần thiết để chạy chương trình.

## Lời gọi hệ thống và quản lý tài nguyên

Điểm vào của chương trình (thường là hàm tên `main`) được gọi để bắt đầu thực thi code do lập trình viên viết.

## Kiến trúc Von Neumann

Trong kiến trúc Von Neumann, CPU thực thi các lệnh được lưu trong bộ nhớ.

## Kết thúc chương trình

Cuối cùng, khi chương trình hoàn thành tác vụ, hoặc người dùng chủ động tắt ứng dụng, chương trình sẽ bắt đầu giai đoạn dọn dẹp. Gồm đóng các file descriptor đang mở, giải phóng tài nguyên mạng và trả bộ nhớ cho hệ thống.
