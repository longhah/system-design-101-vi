---
title: 'Dịch vụ tìm kiếm lân cận'
description: 'Khám phá thiết kế dịch vụ tìm kiếm lân cận để tìm địa điểm gần đó.'
image: "https://assets.bytebytego.com/diagrams/0306-proximity-service-design.jpg"
createdAt: "2024-03-14"
draft: false
categories:
  - how-it-works
tags:
  - "Location Services"
  - "Geospatial Data"
---

![](https://assets.bytebytego.com/diagrams/0306-proximity-service-design.jpg)

Làm thế nào chúng ta tìm được các nhà hàng gần đó trên Yelp hay Google Maps? Dưới đây là một số chi tiết thiết kế đằng sau hậu trường.

Có hai service chính (xem sơ đồ dưới đây):

## Business Service

*   Thêm/xoá/cập nhật thông tin nhà hàng
*   Khách hàng xem chi tiết nhà hàng

## Location-based Service

*   Với một bán kính và vị trí, trả về danh sách các nhà hàng gần đó

Làm sao lưu vị trí nhà hàng trong database để LBS có thể trả về các nhà hàng gần đó một cách hiệu quả?

Lưu latitude và longitude của nhà hàng trong database ư? Truy vấn sẽ rất kém hiệu quả khi bạn phải tính khoảng cách giữa bạn và từng nhà hàng.

Một cách để tăng tốc tìm kiếm là dùng thuật toán geohash.

Đầu tiên, chia hành tinh thành bốn góc phần tư theo kinh tuyến gốc và xích đạo：

*   Khoảng latitude \[-90, 0] được biểu diễn bằng 0
*   Khoảng latitude \[0, 90] được biểu diễn bằng 1
*   Khoảng longitude \[-180, 0] được biểu diễn bằng 0
*   Khoảng longitude \[0, 180] được biểu diễn bằng 1

Thứ hai, chia mỗi ô thành bốn ô nhỏ hơn. Mỗi ô có thể được biểu diễn bằng cách xen kẽ bit longitude và bit latitude.

Vậy khi bạn muốn tìm các nhà hàng gần đó trong ô được tô đỏ, bạn có thể viết SQL như:

SELECT \* FROM geohash\_index WHERE geohash LIKE \`01%\`

Geohash có một số hạn chế. Có thể có rất nhiều nhà hàng trong một ô (trung tâm New York), nhưng lại không có nhà hàng nào trong ô khác (giữa đại dương). Vì vậy có những thuật toán phức tạp hơn để tối ưu quá trình này. Hãy cho tôi biết nếu bạn quan tâm đến chi tiết.
