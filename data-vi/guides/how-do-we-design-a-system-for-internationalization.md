---
title: 'Cách thiết kế hệ thống đa ngôn ngữ (Internationalization)'
description: 'Học cách thiết kế hệ thống quốc tế hoá hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0235-internationalization.jpeg"
createdAt: "2024-03-06"
draft: false
categories:
  - how-it-works
tags:
  - "internationalization"
  - "system design"
---

![](https://assets.bytebytego.com/diagrams/0235-internationalization.jpeg)

Sơ đồ dưới đây cho thấy cách quốc tế hoá một website thương mại điện tử đơn giản.

Mỗi quốc gia có văn hoá, giá trị và thói quen khác nhau. Khi thiết kế ứng dụng cho thị trường quốc tế, ta cần bản địa hoá ứng dụng theo nhiều cách:

## Ngôn ngữ

*   Trích xuất và quản lý toàn bộ văn bản trong một hệ thống riêng. Ví dụ:

    *   Không nên đặt bất kỳ prompt nào trong mã nguồn.
    *   Nên tránh nối chuỗi trong code.
    *   Nên bỏ văn bản ra khỏi hình ảnh.

*   Dùng câu hoàn chỉnh và tránh các thành phần văn bản động.
*   Hiển thị dữ liệu kinh doanh như tiền tệ bằng các ngôn ngữ khác nhau.

## Bố cục

*   Mô tả độ dài văn bản và dành đủ không gian quanh văn bản cho các ngôn ngữ khác nhau.
*   Lên kế hoạch cho xuống dòng và cắt bớt.
*   Giữ nhãn văn bản trên nút ngắn gọn.
*   Điều chỉnh cách hiển thị số, ngày, timestamp và địa chỉ.

## Múi giờ

Hiển thị thời gian nên tách biệt khỏi lưu trữ timestamp.

Thông lệ là dùng timestamp UTC (Coordinated Universal Time) cho cơ sở dữ liệu và dịch vụ backend, và dùng múi giờ địa phương để hiển thị ở frontend.

## Tiền tệ

Ta cần xác định các loại tiền tệ hiển thị và tiền tệ quyết toán. Ta cũng cần thiết kế dịch vụ ngoại hối để báo giá.

## Pháp nhân công ty và kế toán

Vì cần lập các pháp nhân khác nhau cho từng quốc gia, và các pháp nhân này tuân theo quy định và chuẩn kế toán khác nhau, hệ thống cần hỗ trợ nhiều phương pháp hạch toán. Thường cần quản lý ngân quỹ cấp công ty. Ta cũng cần tách logic nghiệp vụ để phù hợp thói quen sử dụng khác nhau ở từng quốc gia hay khu vực.
