---
title: 'Giải thích quá trình khởi động của Linux'
description: 'Khám phá quá trình khởi động Linux, từ BIOS/UEFI đến đăng nhập người dùng.'
image: "https://assets.bytebytego.com/diagrams/0213-linux-boot-process-explained.png"
createdAt: "2024-03-11"
draft: false
categories:
  - software-architecture
  - software-development
tags:
  - "Linux"
  - "Operating Systems"
---

![](https://assets.bytebytego.com/diagrams/0213-linux-boot-process-explained.png)

Hầu như mọi kỹ sư phần mềm đều từng dùng Linux, nhưng chỉ số ít biết quá trình khởi động của nó diễn ra thế nào. Hãy cùng tìm hiểu.

## Bước 1

Khi ta bật nguồn, firmware BIOS (Basic Input/Output System) hoặc UEFI (Unified Extensible Firmware Interface) được nạp từ bộ nhớ không bay hơi và thực thi POST (Power On Self Test).

## Bước 2

BIOS/UEFI phát hiện các thiết bị kết nối với hệ thống, bao gồm CPU, RAM và thiết bị lưu trữ.

## Bước 3

Chọn thiết bị khởi động để boot hệ điều hành. Có thể là ổ cứng, server mạng hoặc CD ROM.

## Bước 4

BIOS/UEFI chạy boot loader (GRUB), thứ cung cấp menu để chọn hệ điều hành hoặc các chức năng của kernel.

## Bước 5

Sau khi kernel sẵn sàng, ta chuyển sang không gian người dùng (user space). Kernel khởi động systemd như tiến trình người dùng đầu tiên, tiến trình này quản lý các process và service, dò tìm phần cứng còn lại, mount các filesystem và chạy môi trường desktop.

## Bước 6

Theo mặc định, systemd kích hoạt unit default. target khi hệ thống khởi động. Các unit phân tích khác cũng được thực thi.

## Bước 7

Hệ thống chạy một tập script khởi động và cấu hình môi trường.

## Bước 8

Người dùng được hiển thị cửa sổ đăng nhập. Hệ thống lúc này đã sẵn sàng.
