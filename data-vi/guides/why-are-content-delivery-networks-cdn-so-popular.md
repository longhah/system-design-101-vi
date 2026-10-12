---
title: 'Vì sao Content Delivery Network (CDN) lại phổ biến đến vậy?'
description: 'Khám phá sự phổ biến của CDN và tác động của chúng tới hiệu năng.'
image: "https://assets.bytebytego.com/diagrams/0420-why-cdns-are-so-popular.png"
createdAt: "2024-02-16"
draft: false
categories:
  - caching-performance
tags:
  - CDN
  - Performance
---

![](https://assets.bytebytego.com/diagrams/0420-why-cdns-are-so-popular.png)

Thị trường CDN dự kiến đạt gần 38 tỷ USD vào năm 2028. Những công ty như Akamai, Cloudflare và Amazon CloudFront đang đầu tư rất mạnh vào lĩnh vực này.

## Tác động của CDN

CDN cải thiện hiệu năng, tăng tính sẵn sàng và tối ưu chi phí băng thông. Nhờ dùng CDN, độ trễ giảm đi đáng kể.

## Luồng yêu cầu qua CDN

Sau khi phân giải DNS, thiết bị của người dùng gửi yêu cầu nội dung tới CDN edge server.

*   Edge server kiểm tra cache cục bộ xem có nội dung đó không. Nếu có, edge server phục vụ nội dung cho người dùng.

*   Nếu không có, edge server chuyển tiếp yêu cầu tới origin server.

*   Sau khi nhận nội dung từ origin server, edge server lưu một bản vào cache và gửi cho người dùng.

## Kiến trúc của CDN

Kiến trúc của CDN gồm nhiều thành phần:

*   **Origin Server:** Đây là nguồn nội dung chính.

*   **Edge Server:** Chúng cache và phục vụ nội dung cho người dùng, được phân bố khắp thế giới.

*   **DNS:** DNS phân giải tên miền thành địa chỉ IP của edge server gần nhất

*   **Control Plane:** Chịu trách nhiệm cấu hình và quản lý các edge server.

## Định tuyến yêu cầu trong CDN

*   **GSLB:** Định tuyến yêu cầu của người dùng tới server dựa trên các yếu tố như khoảng cách địa lý, tải của server, tình trạng mạng

*   **Anycast DNS:** Cho phép nhiều server chia sẻ cùng một địa chỉ IP. Nó giúp định tuyến lưu lượng đến tới data center gần nhất.

*   **Internet Exchange Point:** Các nhà cung cấp CDN đặt hiện diện tại những IXP lớn, cho phép họ trao đổi lưu lượng trực tiếp với ISP và các mạng khác.

## Thực hành tốt nhất

Một số thực hành tốt nhất để tối ưu hiệu năng CDN liên quan tới khía cạnh bảo mật, tối ưu caching và tối ưu nội dung.
