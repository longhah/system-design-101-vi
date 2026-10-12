---
title: 'CDN hoạt động thế nào?'
description: 'Khám phá cách mạng phân phối nội dung (CDN) tăng tốc việc phân phối nội dung.'
image: "https://assets.bytebytego.com/diagrams/0230-how-cdn-works.png"
createdAt: "2024-03-03"
draft: false
categories:
  - caching-performance
tags:
  - "CDN"
  - "Networking"
---

![](https://assets.bytebytego.com/diagrams/0230-how-cdn-works.png)

Mạng phân phối nội dung (CDN) là các server phân tán theo địa lý (còn gọi là edge server) giúp phân phối nhanh nội dung tĩnh và động. Hãy cùng xem nó hoạt động thế nào.

Giả sử Bob sống ở New York muốn truy cập một website thương mại điện tử được triển khai ở London. Nếu request đi đến server đặt tại London, phản hồi sẽ khá chậm. Vì vậy ta triển khai các CDN server gần nơi Bob sống, và nội dung sẽ được tải từ CDN server gần đó.

Sơ đồ trên minh hoạ quá trình:

## CDN hoạt động thế nào

*   Bob nhập [www.myshop.com](http://www.myshop.com/) vào trình duyệt. Trình duyệt tra tên miền trong cache DNS cục bộ.

*   Nếu tên miền không có trong cache DNS cục bộ, trình duyệt đến DNS resolver để phân giải tên. DNS resolver thường nằm ở nhà cung cấp dịch vụ internet (ISP).

*   DNS resolver phân giải tên miền theo cách đệ quy (xem bài trước của tôi để biết chi tiết). Cuối cùng, nó hỏi authoritative name server để phân giải tên miền.

*   Nếu không dùng CDN, authoritative name server trả về địa chỉ IP của [www.myshop.com](http://www.myshop.com/). Nhưng với CDN, authoritative name server có một alias trỏ đến [www.myshop.cdn.com](http://www.myshop.cdn.com/) (tên miền của CDN server).

*   DNS resolver hỏi authoritative name server để phân giải [www.myshop.cdn.com](http://www.myshop.cdn.com/).

*   Authoritative name server trả về tên miền cho load balancer của CDN: [www.myshop.lb.com](http://www.myshop.lb.com/).

*   DNS resolver hỏi load balancer của CDN để phân giải [www.myshop.lb.com](http://www.myshop.lb.com/). Load balancer chọn một CDN edge server tối ưu dựa trên địa chỉ IP của người dùng, ISP của người dùng, nội dung được yêu cầu và tải của server.

*   Load balancer của CDN trả về địa chỉ IP của CDN edge server cho [www.myshop.lb.com](http://www.myshop.lb.com/).

*   Giờ cuối cùng ta đã có địa chỉ IP thực để truy cập. DNS resolver trả địa chỉ IP về cho trình duyệt.

*   Trình duyệt truy cập CDN edge server để tải nội dung. Có hai loại nội dung được cache trên CDN server: nội dung tĩnh và nội dung động. Loại đầu gồm trang tĩnh, hình ảnh, video; loại sau gồm kết quả của edge computing.

*   Nếu cache của edge CDN server không có nội dung, nó đi lên CDN server khu vực. Nếu vẫn không tìm thấy nội dung, nó đi lên CDN server trung tâm, thậm chí đi đến origin – web server ở London. Đây gọi là mạng phân phối CDN, nơi các server được triển khai theo địa lý.
