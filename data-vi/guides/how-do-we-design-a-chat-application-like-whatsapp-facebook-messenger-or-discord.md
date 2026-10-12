---
title: 'Thiết kế ứng dụng Chat'
description: 'Khám phá kiến trúc của các ứng dụng chat như WhatsApp và Messenger.'
image: "https://assets.bytebytego.com/diagrams/0134-chat-app.jpeg"
createdAt: "2024-03-10"
draft: false
categories:
  - how-it-works
tags:
  - architecture
  - messaging
---

![](https://assets.bytebytego.com/diagrams/0134-chat-app.jpeg)

Sơ đồ dưới đây cho thấy thiết kế ứng dụng chat 1-1 đơn giản hoá.

## Luồng đăng nhập của người dùng

*   Bước 1: Alice đăng nhập vào ứng dụng chat và thiết lập kết nối web socket với phía server.

*   Bước 2-4: Presence service nhận thông báo của Alice, cập nhật trạng thái hiện diện và thông báo cho bạn bè của Alice.

## Luồng nhắn tin

*   Bước 1-2: Alice gửi tin nhắn cho Bob. Tin nhắn được định tuyến đến Chat Service A.

*   Bước 3-4: Tin nhắn được gửi đến sequencing service, nơi sinh ID duy nhất, và được lưu trữ bền vững trong message store.

*   Bước 5: Tin nhắn được gửi vào message sync queue để đồng bộ đến chat service của Bob.

*   Bước 6: Trước khi chuyển tiếp tin nhắn, message sync service kiểm tra trạng thái hiện diện của Bob:

    *   Nếu Bob đang online, tin nhắn được gửi đến chat service B.

    *   Nếu Bob offline, tin nhắn được gửi đến push server và đẩy đến thiết bị của Bob.

*   Bước 7-8: Nếu Bob đang online, tin nhắn được đẩy đến Bob qua web socket.
