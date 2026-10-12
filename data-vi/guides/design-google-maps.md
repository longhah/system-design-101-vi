---
title: 'Thiết kế Google Maps'
description: 'Học cách thiết kế phiên bản đơn giản hoá của Google Maps.'
image: "https://assets.bytebytego.com/diagrams/0207-google-maps.png"
createdAt: "2024-03-09"
draft: false
categories:
  - how-it-works
tags:
  - "System Design"
  - "Maps"
---

![](https://assets.bytebytego.com/diagrams/0207-google-maps.png)

Google khởi động dự án **Google Maps** năm 2005. Tính đến tháng 3/2021, Google Maps có một tỷ người dùng hoạt động mỗi ngày, bao phủ 99% thế giới.

Dù Google Maps là một hệ thống rất phức tạp, ta có thể chia nó thành 3 thành phần cấp cao. Trong bài này, hãy xem cách thiết kế một Google Maps đơn giản.

## Location Service

Location service chịu trách nhiệm ghi lại cập nhật vị trí của người dùng. Ứng dụng Google Maps gửi cập nhật vị trí vài giây một lần. Dữ liệu vị trí người dùng được dùng trong nhiều trường hợp:

*   phát hiện đường mới và đường vừa đóng.
*   cải thiện độ chính xác của bản đồ theo thời gian.
*   làm đầu vào cho dữ liệu giao thông trực tiếp.

## Map Rendering

Bản đồ thế giới được chiếu thành một ảnh bản đồ 2D khổng lồ. Nó được chia thành các khối ảnh nhỏ gọi là "tile" (xem bên dưới). Các tile là tĩnh, không thay đổi thường xuyên. Cách hiệu quả để phục vụ tệp tile tĩnh là dùng CDN dựa trên lưu trữ đám mây như S3. Người dùng có thể tải các tile cần thiết để ghép thành bản đồ từ CDN gần nhất.

Nếu người dùng phóng to, thu nhỏ và kéo khung nhìn bản đồ trên client để khám phá xung quanh thì sao?

Một cách hiệu quả là tính trước các khối bản đồ ở các mức zoom khác nhau và tải ảnh khi cần.

## Navigation Service

Thành phần này chịu trách nhiệm tìm lộ trình đủ nhanh từ điểm A đến điểm B. Nó gọi hai dịch vụ để hỗ trợ tính đường đi:

1.  Geocoding Service: chuyển địa chỉ cho trước thành cặp vĩ độ/kinh độ.
2.  Route Planner Service: dịch vụ này làm ba việc theo thứ tự:

    *   Tính top-K đường đi ngắn nhất giữa A và B
    *   Ước tính thời gian cho mỗi đường dựa trên giao thông hiện tại và dữ liệu lịch sử
    *   Xếp hạng các đường đi theo dự đoán thời gian và bộ lọc của người dùng. Ví dụ, người dùng không muốn tránh đường thu phí.
