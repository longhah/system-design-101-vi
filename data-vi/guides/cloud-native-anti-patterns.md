---
title: 'Các anti-pattern của Cloud Native'
description: 'Tránh các cạm bẫy phổ biến khi phát triển cloud-native để có ứng dụng vững chắc.'
image: "https://assets.bytebytego.com/diagrams/0070-cloud-native-anti-patterns.png"
createdAt: "2024-02-25"
draft: false
categories:
  - devops-cicd
tags:
  - "Cloud Native"
  - "Anti-Patterns"
---

Khi nhận biết các anti-pattern này và tuân theo thực hành tốt nhất của cloud-native, bạn có thể thiết kế, xây dựng và vận hành ứng dụng cloud-native vững chắc, dễ mở rộng và tiết kiệm chi phí hơn.

![](https://assets.bytebytego.com/diagrams/0070-cloud-native-anti-patterns.png)

## Kiến trúc Monolith

Một ứng dụng lớn, liên kết chặt, chạy trên đám mây, cản trở khả năng mở rộng và sự linh hoạt.

## Bỏ qua tối ưu chi phí

Dịch vụ đám mây có thể đắt đỏ, và không tối ưu chi phí có thể dẫn đến vượt ngân sách.

## Hạ tầng có thể thay đổi (Mutable Infrastructure)

*   Các thành phần hạ tầng nên được coi là dùng một lần và không bao giờ sửa trực tiếp.

*   Không áp dụng cách này có thể dẫn đến lệch cấu hình (configuration drift), tăng chi phí bảo trì và giảm độ tin cậy.

## Mẫu truy cập DB kém hiệu quả

Dùng truy vấn quá phức tạp hoặc thiếu chỉ mục cơ sở dữ liệu có thể dẫn đến giảm hiệu năng và điểm nghẽn cơ sở dữ liệu.

## Container lớn hoặc image cồng kềnh

Tạo container lớn hoặc dùng image cồng kềnh có thể kéo dài thời gian triển khai, tốn nhiều tài nguyên hơn và làm chậm việc mở rộng ứng dụng.

## Bỏ qua CI/CD Pipeline

Việc triển khai trở nên thủ công và dễ lỗi, cản trở tốc độ và tần suất phát hành phần mềm.

## Phụ thuộc tài nguyên dùng chung

Ứng dụng dựa vào tài nguyên dùng chung như cơ sở dữ liệu có thể gây tranh chấp và điểm nghẽn, ảnh hưởng đến hiệu năng chung.

## Dùng quá nhiều dịch vụ đám mây mà không có chiến lược

Dù nhà cung cấp đám mây có vô số dịch vụ, dùng quá nhiều mà không có chiến lược rõ ràng có thể gây phức tạp và khiến ứng dụng khó quản lý hơn.

## Thành phần có trạng thái (Stateful)

Dựa vào trạng thái lưu trữ lâu dài trong ứng dụng có thể gây phức tạp, cản trở khả năng mở rộng và hạn chế khả năng chịu lỗi.
