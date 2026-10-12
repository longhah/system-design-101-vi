---
title: 'Tổng quan về các hệ thống lưu trữ'
description: 'Tổng quan chi tiết về block storage, file storage và object storage.'
image: "https://assets.bytebytego.com/diagrams/0346-storage-system.png"
createdAt: "2024-02-13"
draft: false
categories:
  - database-and-storage
tags:
  - "Storage Systems"
  - "Data Storage"
---

![](https://assets.bytebytego.com/diagrams/0346-storage-system.png)

# **Tổng quan về các hệ thống lưu trữ**

Hãy cùng điểm lại các hệ thống lưu trữ nói chung.

Các hệ thống lưu trữ chia thành ba nhóm lớn:

*   Block storage
*   File storage
*   Object storage

Sơ đồ trên minh hoạ sự so sánh giữa các hệ thống lưu trữ khác nhau.

## Block Storage

Block storage ra đời đầu tiên, vào những năm 1960. Các thiết bị lưu trữ phổ biến như ổ cứng (HDD) và ổ thể rắn (SSD) gắn trực tiếp vào server đều được coi là block storage.

Block storage trình bày các block thô cho server dưới dạng một volume. Đây là dạng lưu trữ linh hoạt và đa dụng nhất. Server có thể format các block thô và dùng chúng như một file system, hoặc có thể giao quyền kiểm soát các block đó cho một ứng dụng. Một số ứng dụng như database hay virtual machine engine quản lý trực tiếp các block này để vắt kiệt từng giọt hiệu năng.

Block storage không giới hạn ở lưu trữ gắn trực tiếp. Block storage có thể được kết nối với server qua mạng tốc độ cao hoặc qua các giao thức kết nối chuẩn công nghiệp như Fibre Channel (FC) và iSCSI. Về mặt khái niệm, block storage gắn qua mạng vẫn trình bày các block thô. Với server, nó hoạt động giống hệt block storage gắn trực tiếp. Dù qua mạng hay gắn trực tiếp, block storage hoàn toàn thuộc sở hữu của một server duy nhất. Nó không phải là tài nguyên chia sẻ.

## File storage

File storage được xây dựng trên nền block storage. Nó cung cấp một lớp trừu tượng cao hơn để xử lý file và thư mục dễ dàng hơn. Dữ liệu được lưu dưới dạng file trong một cấu trúc thư mục phân cấp. File storage là giải pháp lưu trữ đa dụng phổ biến nhất. File storage có thể được rất nhiều server truy cập bằng các giao thức mạng cấp file phổ biến như SMB/CIFS và NFS. Các server truy cập file storage không cần phải xử lý sự phức tạp của việc quản lý block, format volume, v.v. Sự đơn giản của file storage khiến nó trở thành giải pháp tuyệt vời để chia sẻ số lượng lớn file và thư mục trong một tổ chức.

## Object storage

Object storage là giải pháp mới. Nó thực hiện một đánh đổi rất có chủ đích: hy sinh hiệu năng để lấy độ bền cao, quy mô khổng lồ và chi phí thấp. Nó nhắm đến dữ liệu tương đối "lạnh" và chủ yếu dùng cho lưu trữ (archival) và backup. Object storage lưu mọi dữ liệu dưới dạng object trong một cấu trúc phẳng. Không có cấu trúc thư mục phân cấp. Truy cập dữ liệu thường được cung cấp qua RESTful API. Nó tương đối chậm so với các loại lưu trữ khác. Hầu hết nhà cung cấp public cloud đều có sản phẩm object storage, chẳng hạn AWS S3, Google block storage và Azure blob storage.
