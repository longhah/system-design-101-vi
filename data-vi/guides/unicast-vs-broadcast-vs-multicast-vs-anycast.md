---
title: 'Unicast vs Broadcast vs Multicast vs Anycast'
description: 'Hiểu sự khác biệt giữa unicast, broadcast, multicast và anycast.'
image: 'https://assets.bytebytego.com/diagrams/0125-unicast-vs-broadcast-vs-multicast-vs-anycast.png'
createdAt: '2024-02-19'
draft: false
categories:
  - api-web-development
tags:
  - Network Communication
  - Protocols
---

![Unicast vs Broadcast vs Multicast vs Anycast](https://assets.bytebytego.com/diagrams/0125-unicast-vs-broadcast-vs-multicast-vs-anycast.png)

Đây là 4 phương thức giao tiếp mạng bạn nhất định phải biết.

*   **Unicast**

    Một người gửi duy nhất và một người nhận duy nhất.

    Ví dụ, giao tiếp giữa hai người trong một bữa tiệc.

    Được dùng trong các giao thức như HTTP, FTP và SMTP.

*   **Broadcast**

    Một người gửi và nhiều người nhận.

    Ví dụ, một người trong bữa tiệc đứng lên bục và hét thông điệp cho mọi người. Tuy nhiên, điều đó không có nghĩa mọi người nhận đều nhận được thông điệp.

    Được dùng trong Address Resolution Protocol, DHCP và NTP.

*   **Multicast**

    Gửi từ người gửi đến một nhóm thiết bị cụ thể trong mạng. Đây là trường hợp đặc biệt của định tuyến broadcast.

    Ví dụ, một thành viên trong nhóm nói và lắng nghe các thành viên khác trong nhóm tại bữa tiệc.

    Được dùng trong IPTV và các ứng dụng hội nghị truyền hình.

*   **Anycast**

    Gửi từ người gửi đến một thiết bị duy nhất hoặc một nhóm thiết bị cụ thể.

    Ví dụ, nói lời cảm ơn đến một host trong nhóm host tổ chức bữa tiệc. Tất cả host khác cũng được kỳ vọng nhận được lời cảm ơn.

    Được dùng trong truy vấn DNS và CDN.
