---
title: 'Quadtree'
description: 'Khám phá cấu trúc dữ liệu quadtree để phân vùng dữ liệu không gian.'
image: "https://assets.bytebytego.com/diagrams/0311-quadtree.jpg"
createdAt: "2024-03-03"
draft: false
categories:
  - how-it-works
tags:
  - "Data Structures"
  - "Algorithms"
---

![](https://assets.bytebytego.com/diagrams/0311-quadtree.jpg)

Hãy cùng khám phá một cấu trúc dữ liệu khác để tìm các nhà hàng gần đó trên Yelp hoặc Google Maps.

Quadtree là một cấu trúc dữ liệu thường được dùng để phân vùng không gian hai chiều bằng cách đệ quy chia nó thành bốn góc phần tư (ô) cho đến khi nội dung của các ô thoả mãn một tiêu chí nhất định.

Quadtree là một **cấu trúc dữ liệu trong bộ nhớ** và không phải là một giải pháp database. Nó chạy trên mỗi LBS server (Location-Based Service, xem bài tuần trước), và cấu trúc dữ liệu được xây dựng vào thời điểm server khởi động.

Sơ đồ thứ hai giải thích chi tiết hơn quá trình xây dựng quadtree. Node gốc đại diện cho toàn bộ bản đồ thế giới. Node gốc được đệ quy chia thành 4 góc phần tư cho đến khi không còn node nào chứa hơn 100 doanh nghiệp.

## Làm sao lấy được các doanh nghiệp gần đó với quadtree?

*   Xây dựng quadtree trong bộ nhớ.

*   Sau khi quadtree được xây dựng, bắt đầu tìm kiếm từ node gốc và duyệt cây cho đến khi tìm thấy node lá chứa điểm gốc tìm kiếm.

*   Nếu node lá đó có 100 doanh nghiệp, trả về node đó. Ngược lại, thêm các doanh nghiệp từ các node lân cận cho đến khi trả về đủ số doanh nghiệp.

## Cập nhật LBS server và xây dựng lại quadtree

*   Có thể mất vài phút để xây dựng quadtree trong bộ nhớ với 200 triệu doanh nghiệp vào thời điểm server khởi động.

*   Trong lúc quadtree đang được xây dựng, server không thể phục vụ traffic.

*   Vì vậy, chúng ta nên triển khai phiên bản mới của server tăng dần đến một tập nhỏ server mỗi lần. Điều này tránh việc đưa một phần lớn cụm server offline và gây brownout dịch vụ.
