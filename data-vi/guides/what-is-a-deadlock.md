---
title: 'Deadlock là gì?'
description: 'Khám phá deadlock: điều kiện, cách phòng ngừa và chiến lược khôi phục.'
image: "https://assets.bytebytego.com/diagrams/0411-what-is-a-deadlock.png"
createdAt: "2024-03-11"
draft: false
categories:
  - computer-fundamentals
tags:
  - "Concurrency"
  - "Databases"
---

Deadlock xảy ra khi hai hoặc nhiều giao dịch chờ nhau giải phóng lock trên các tài nguyên mà chúng cần để tiếp tục xử lý. Kết quả là không giao dịch nào có thể tiếp tục và chúng chờ đợi vô thời hạn.

![](https://assets.bytebytego.com/diagrams/0411-what-is-a-deadlock.png)

## Điều kiện Coffman

Điều kiện Coffman, được đặt theo tên Edward G. Coffman, Jr., người đầu tiên mô tả chúng vào năm 1971, nêu bốn điều kiện cần thiết phải cùng tồn tại để deadlock xảy ra:

*   Loại trừ tương hỗ (Mutual Exclusion)
*   Giữ và chờ (Hold and Wait)
*   Không có quyền chiếm đoạt (No Preemption)
*   Chờ vòng (Circular Wait)

## Phòng ngừa deadlock

*   Sắp thứ tự tài nguyên: áp đặt một thứ tự toàn phần cho tất cả các loại tài nguyên, và yêu cầu mỗi tiến trình xin tài nguyên theo thứ tự tăng dần nghiêm ngặt.

*   Timeout: Một tiến trình giữ tài nguyên quá lâu có thể bị rollback.

*   Thuật toán Banker: Thuật toán tránh deadlock mô phỏng việc cấp phát tài nguyên cho các tiến trình, giúp quyết định liệu có an toàn để đáp ứng yêu cầu tài nguyên dựa trên khả năng sẵn có trong tương lai hay không, từ đó tránh các trạng thái không an toàn.

## Khôi phục deadlock

*   Chọn nạn nhân (victim): Hầu hết Database Management System (DBMS) và hệ điều hành hiện đại triển khai các thuật toán tinh vi để phát hiện deadlock và chọn nạn nhân, thường cho phép tuỳ chỉnh tiêu chí chọn nạn nhân qua cấu hình. Việc chọn có thể dựa trên mức sử dụng tài nguyên, độ ưu tiên giao dịch, chi phí rollback, v.v.

*   Rollback: Cơ sở dữ liệu có thể rollback toàn bộ giao dịch hoặc chỉ rollback vừa đủ để phá vỡ deadlock. Các giao dịch bị rollback có thể được hệ quản trị cơ sở dữ liệu khởi động lại tự động.
