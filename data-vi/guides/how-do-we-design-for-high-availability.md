---
title: 'Cách thiết kế cho tính sẵn sàng cao'
description: 'Khám phá các chiến lược chính để thiết kế hệ thống có tính sẵn sàng cao.'
image: "https://assets.bytebytego.com/diagrams/0211-high-availability.jpg"
createdAt: "2024-03-11"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - high-availability
  - system-design
---

![](https://assets.bytebytego.com/diagrams/0211-high-availability.jpg)

Availability (tính sẵn sàng) nghĩa là gì khi thiết kế hệ thống?

Trong định lý CAP nổi tiếng của nhà khoa học máy tính Eric Brewer, Availability nghĩa là tất cả các node (không lỗi) đều sẵn sàng cho truy vấn trong hệ thống phân tán. Khi bạn gửi yêu cầu đến các node, một node không lỗi sẽ trả về phản hồi hợp lý trong khoảng thời gian hợp lý (không lỗi hay timeout).

Thông thường, ta thiết kế hệ thống cho tính sẵn sàng cao. Ví dụ, khi nói mục tiêu thiết kế là 4-9 (four nines), nghĩa là dịch vụ phải hoạt động 99,99% thời gian. Điều này cũng có nghĩa dịch vụ chỉ được ngừng tối đa 52,5 phút mỗi năm.

Lưu ý availability chỉ đảm bảo ta nhận được phản hồi; nó không đảm bảo dữ liệu là mới nhất.

Sơ đồ dưới đây cho thấy cách biến "Product Inventory" một node thành kiến trúc hai node có tính sẵn sàng cao.

## Các kiến trúc sẵn sàng cao

*   **Primary-Backup:** node backup chỉ là dự phòng, dữ liệu được sao chép từ primary sang backup. Khi primary lỗi, ta cần chuyển thủ công sang node backup.

    Node backup có thể gây lãng phí tài nguyên phần cứng.

*   **Primary-Secondary:** kiến trúc này giống primary-backup, nhưng node secondary có thể nhận yêu cầu đọc để cân bằng tải đọc. Do độ trễ khi sao chép dữ liệu từ primary sang secondary, dữ liệu đọc từ secondary có thể không nhất quán với primary.

*   **Primary-Primary:** cả hai node đều là primary, cả hai đều xử lý được đọc/ghi, và dữ liệu được sao chép giữa hai node. Kiến trúc này tăng thông lượng nhưng có ít trường hợp dùng. Ví dụ, nếu cả hai node cùng cập nhật một sản phẩm, trạng thái cuối cùng có thể không đoán trước được. Hãy dùng kiến trúc này một cách thận trọng!

    Nếu ta triển khai node trên Amazon EC2, có tính sẵn sàng 90%, kiến trúc hai node sẽ tăng tính sẵn sàng từ 90% lên 99%.
