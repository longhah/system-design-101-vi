---
title: 'Paging vs segmentation'
description: 'Khám phá paging vs segmentation: các kỹ thuật quản lý bộ nhớ.'
image: "https://assets.bytebytego.com/diagrams/0269-memory-allocation-paging-vs-segmentation.png"
createdAt: "2024-03-05"
draft: false
categories:
  - computer-fundamentals
tags:
  - "Memory Management"
  - "Operating Systems"
---

![](https://assets.bytebytego.com/diagrams/0269-memory-allocation-paging-vs-segmentation.png)

## Paging

Paging là cơ chế quản lý bộ nhớ loại bỏ nhu cầu cấp phát bộ nhớ vật lý liên tục. Không gian địa chỉ của tiến trình được chia thành các khối kích thước cố định gọi là page, còn bộ nhớ vật lý được chia thành các khối kích thước cố định gọi là frame.

Quá trình chuyển đổi địa chỉ diễn ra qua 3 bước:

*   Không gian địa chỉ logic: Địa chỉ logic (do CPU tạo ra) được chia thành số hiệu page (page number) và độ lệch trong page (page offset).
*   Tra bảng page: Số hiệu page được dùng làm chỉ mục vào bảng page để tìm số hiệu frame tương ứng.
*   Hình thành địa chỉ vật lý: Số hiệu frame được kết hợp với page offset để tạo thành địa chỉ vật lý trong bộ nhớ.

### Ưu điểm:

*   Loại bỏ phân mảnh ngoài (external fragmentation).
*   Đơn giản hoá việc cấp phát bộ nhớ.
*   Hỗ trợ swapping và bộ nhớ ảo hiệu quả.

## Segmentation

Segmentation là kỹ thuật quản lý bộ nhớ trong đó bộ nhớ được chia thành các segment có kích thước thay đổi, dựa trên sự phân chia logic của chương trình như hàm, object hoặc mảng dữ liệu.

Quá trình chuyển đổi địa chỉ diễn ra qua 3 bước:

*   Không gian địa chỉ logic: Địa chỉ logic gồm số hiệu segment và độ lệch trong segment đó.
*   Tra bảng segment: Số hiệu segment được dùng làm chỉ mục vào bảng segment để tìm địa chỉ cơ sở của segment.
*   Hình thành địa chỉ vật lý: Địa chỉ cơ sở được cộng với độ lệch để tạo thành địa chỉ vật lý trong bộ nhớ.

### Ưu điểm:

*   Tách biệt về mặt logic các phần khác nhau của chương trình.
*   Hỗ trợ bảo vệ và chia sẻ segment.
*   Đơn giản hoá việc quản lý các cấu trúc dữ liệu đang phát triển.
