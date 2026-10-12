---
title: 'Bảng tóm tắt thiết kế hệ thống chịu lỗi'
description: 'Các nguyên tắc hàng đầu để thiết kế hệ thống vững chắc, chịu lỗi.'
image: "https://assets.bytebytego.com/diagrams/0139-cheat-sheet-for-fault-tolerant-systems.png"
createdAt: "2024-02-14"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Fault Tolerance"
  - "System Design"
---

![](https://assets.bytebytego.com/diagrams/0139-cheat-sheet-for-fault-tolerant-systems.png)

Thiết kế hệ thống chịu lỗi (fault-tolerant) là điều then chốt để đảm bảo tính sẵn sàng và độ tin cậy cao trong nhiều loại ứng dụng. Dưới đây là sáu nguyên tắc hàng đầu khi thiết kế hệ thống chịu lỗi:

## Replication (Sao chép)

Replication là tạo nhiều bản sao dữ liệu hoặc dịch vụ trên các node hoặc vị trí khác nhau.

## Redundancy (Dự phòng)

Redundancy là có thêm các thành phần hoặc hệ thống có thể tiếp quản khi xảy ra lỗi.

## Load Balancing (Cân bằng tải)

Cân bằng tải phân phối lưu lượng mạng đến trên nhiều máy chủ để đảm bảo không máy chủ nào trở thành điểm lỗi.

## Cơ chế Failover

Cơ chế failover tự động chuyển sang hệ thống hoặc thành phần dự phòng khi thành phần chính gặp lỗi.

## Graceful Degradation (Suy giảm nhẹ nhàng)

Graceful degradation đảm bảo hệ thống tiếp tục hoạt động với chức năng giảm bớt thay vì sập hoàn toàn khi một số thành phần lỗi.

## Giám sát và cảnh báo

Liên tục giám sát sức khoẻ và hiệu năng hệ thống, và thiết lập cảnh báo cho mọi bất thường hoặc lỗi.
