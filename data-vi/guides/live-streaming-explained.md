---
title: 'Giải thích về live streaming'
description: 'Tìm hiểu cách live streaming hoạt động trên các nền tảng như YouTube và Twitch.'
image: "https://assets.bytebytego.com/diagrams/0260-live-streaming-updated.png"
createdAt: "2024-03-05"
draft: false
categories:
  - how-it-works
tags:
  - "Live Streaming"
  - "Video Streaming"
---

![](https://assets.bytebytego.com/diagrams/0260-live-streaming-updated.png)

Video live streaming trên YouTube, TikTok live hay Twitch hoạt động như thế nào? Kỹ thuật này được gọi là live streaming.

Livestreaming khác với streaming thông thường ở chỗ nội dung video được gửi qua internet theo thời gian thực, thường chỉ với độ trễ vài giây.

Sơ đồ dưới đây giải thích những gì diễn ra ở hậu trường để điều này trở nên khả thi.

## Các bước live streaming

**Bước 1**: Dữ liệu video thô được microphone và camera thu lại. Dữ liệu được gửi tới phía server.

**Bước 2**: Dữ liệu video được nén và mã hóa. Ví dụ, thuật toán nén tách nền và các phần tử video khác ra. Sau khi nén, video được mã hóa theo những chuẩn như H.264. Kích thước dữ liệu video sau bước này nhỏ hơn nhiều.

**Bước 3**: Dữ liệu đã mã hóa được chia thành những phân đoạn nhỏ hơn, thường dài vài giây, để việc tải xuống hoặc stream mất ít thời gian hơn nhiều.

**Bước 4**: Dữ liệu đã phân đoạn được gửi tới streaming server. Streaming server cần hỗ trợ nhiều thiết bị và điều kiện mạng khác nhau. Điều này gọi là 'Adaptive Bitrate Streaming'. Nghĩa là ở bước 2 và 3, ta cần tạo ra nhiều file với tốc độ bit khác nhau.

**Bước 5**: Dữ liệu live streaming được đẩy tới các edge server được CDN (Content Delivery Network) hỗ trợ. Hàng triệu người xem có thể xem video từ một edge server gần họ. CDN giúp giảm đáng kể độ trễ truyền dữ liệu.

**Bước 6**: Thiết bị của người xem giải mã và giải nén dữ liệu video rồi phát video trong trình phát video.

**Bước 7 và 8**: Nếu video cần được lưu lại để xem lại, dữ liệu đã mã hóa được gửi tới một storage server, và người xem có thể yêu cầu xem lại từ đó sau này.

## Các giao thức chuẩn cho live streaming

Các giao thức chuẩn cho live streaming bao gồm:

*   **RTMP (Real-Time Messaging Protocol)**: Ban đầu được Macromedia phát triển để truyền dữ liệu giữa trình phát Flash và server. Ngày nay nó được dùng để stream dữ liệu video qua internet. Lưu ý rằng các ứng dụng hội nghị truyền hình như Skype dùng giao thức RTC (Real-Time Communication) để có độ trễ thấp hơn.
*   **HLS (HTTP Live Streaming)**: Yêu cầu mã hóa H.264 hoặc H.265. Thiết bị Apple chỉ chấp nhận định dạng HLS.
*   **DASH (Dynamic Adaptive Streaming over HTTP)**: DASH không hỗ trợ thiết bị Apple.

Cả HLS và DASH đều hỗ trợ adaptive bitrate streaming.
