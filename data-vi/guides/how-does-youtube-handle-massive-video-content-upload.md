---
title: 'YouTube xử lý khối lượng video tải lên khổng lồ như thế nào'
description: 'Khám phá kiến trúc của YouTube để xử lý khối lượng video tải lên khổng lồ.'
image: 'https://assets.bytebytego.com/diagrams/0425-yt-massive-upload.png'
createdAt: '2024-02-23'
draft: false
categories:
  - real-world-case-studies
tags:
  - Architecture
  - Scalability
---

![](https://assets.bytebytego.com/diagrams/0425-yt-massive-upload.png)

YouTube xử lý trung bình hơn 500 giờ nội dung video được tải lên mỗi phút. Làm sao nó quản lý được điều này?

Sơ đồ trên cho thấy giải pháp mã hoá bằng phần cứng sáng tạo của YouTube công bố năm 2021.

*   **Mã hoá bằng phần mềm truyền thống**

Sứ mệnh của YouTube là chuyển mã (transcode) video thô thành các mức nén khác nhau để thích ứng với các thiết bị xem khác nhau - điện thoại (720p), laptop (1080p) hay TV độ phân giải cao (4k).

Các nhà sáng tạo tải lên một lượng lớn nội dung video lên YouTube mỗi phút. Đặc biệt trong đại dịch COVID-19, mức tiêu thụ video tăng mạnh khi mọi người ở nhà. Mã hoá dựa trên phần mềm trở nên chậm và tốn kém. Điều này cho thấy cần một bộ não xử lý chuyên biệt được thiết kế riêng cho mã hoá/giải mã video.

*   **Bộ não chuyển mã của YouTube - VCU**

Giống như GPU hay TPU được dùng cho tính toán đồ hoạ hoặc học máy, YouTube phát triển VCU (Video transCoding Unit) cho xử lý video quy mô kho hàng (warehouse-scale).

Mỗi cluster có một số server tăng tốc VCU. Mỗi server có nhiều khay tăng tốc, mỗi khay chứa nhiều card VCU. Mỗi card có encoder, decoder, v.v.

Cluster VCU sinh nội dung video với các độ phân giải khác nhau và lưu vào cloud storage.

Thiết kế mới này mang lại cải thiện 20-33 lần về hiệu quả tính toán so với hệ thống tối ưu trước đó.
