---
title: 'Thông báo được đẩy đến điện thoại hoặc PC như thế nào?'
description: 'Tìm hiểu cách push notification hoạt động trên điện thoại và PC với FCM.'
image: "https://assets.bytebytego.com/diagrams/0309-push-notifiction.jpg"
createdAt: "2024-03-12"
draft: false
categories:
  - how-it-works
tags:
  - "notifications"
  - "mobile"
---

![](https://assets.bytebytego.com/diagrams/0309-push-notifiction.jpg)

Một giải pháp nhắn tin (Firebase) có thể được dùng để hỗ trợ đẩy thông báo.

Sơ đồ dưới đây cho thấy cách Firebase Cloud Messaging (FCM) hoạt động.

FCM là giải pháp nhắn tin đa nền tảng có thể soạn, gửi, xếp hàng và định tuyến thông báo một cách đáng tin cậy. Nó cung cấp API thống nhất giữa bên gửi tin (app server) và bên nhận (ứng dụng client). Lập trình viên ứng dụng có thể dùng giải pháp này để tăng tỷ lệ giữ chân người dùng.

Bước 1 - 2: Khi ứng dụng client khởi động lần đầu, nó gửi thông tin xác thực đến FCM, gồm Sender ID, API Key và App ID. FCM tạo Registration Token cho phiên bản ứng dụng client (nên Registration Token còn gọi là Instance ID). Token này phải được đính kèm trong các thông báo.

Bước 3: Ứng dụng client gửi Registration Token đến app server. App server cache token để giao tiếp về sau. Theo thời gian, app server có quá nhiều token cần duy trì, nên thực hành khuyến nghị là lưu token kèm timestamp và định kỳ xoá các token cũ.

Bước 4: Có hai cách gửi tin nhắn. Một là soạn tin trực tiếp trong GUI console (Bước 4.1), hai là gửi tin từ app server (Bước 4.2). Với cách sau, ta có thể dùng Firebase Admin SDK hoặc HTTP.

Bước 5: FCM nhận tin nhắn và xếp hàng chúng trong bộ lưu trữ nếu thiết bị không trực tuyến.

Bước 6: FCM chuyển tiếp tin nhắn đến tầng vận chuyển cấp nền tảng. Tầng vận chuyển này xử lý các cấu hình riêng của từng nền tảng.

Bước 7: Tin nhắn được định tuyến đến các thiết bị đích. Thông báo có thể được hiển thị theo cấu hình gửi từ app server.
