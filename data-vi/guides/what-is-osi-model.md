---
title: 'Giải thích mô hình OSI'
description: 'Tìm hiểu về mô hình OSI và cách dữ liệu được truyền qua mạng.'
image: "https://assets.bytebytego.com/diagrams/0295-osi-model.jpeg"
createdAt: "2024-03-13"
draft: false
categories:
  - computer-fundamentals
tags:
  - "Networking"
  - "OSI Model"
---

![](https://assets.bytebytego.com/diagrams/0295-osi-model.jpeg)

Dữ liệu được gửi qua mạng như thế nào? Vì sao mô hình OSI cần nhiều tầng đến vậy?

Sơ đồ dưới đây cho thấy dữ liệu được đóng gói (encapsulation) và bóc tách (de-encapsulation) ra sao khi truyền qua mạng.

*   Bước 1: Khi Device A gửi dữ liệu tới Device B qua mạng bằng giao thức HTTP, đầu tiên một HTTP header được thêm vào ở tầng application.

*   Bước 2: Sau đó một header TCP hoặc UDP được thêm vào dữ liệu. Nó được đóng gói thành TCP segment ở tầng transport. Header chứa source port, destination port và số thứ tự (sequence number).

*   Bước 3: Các segment sau đó được đóng gói với một IP header ở tầng network. IP header chứa địa chỉ IP nguồn/đích.

*   Bước 4: IP datagram được thêm một MAC header ở tầng data link, cùng địa chỉ MAC nguồn/đích.

*   Bước 5: Các frame đã đóng gói được đưa xuống tầng physical và truyền qua mạng dưới dạng bit nhị phân.

*   Bước 6-10: Khi Device B nhận các bit từ mạng, nó thực hiện quá trình bóc tách, là quá trình ngược lại của đóng gói. Các header được loại bỏ lần lượt theo từng tầng, và cuối cùng Device B có thể đọc được dữ liệu.

Ta cần các tầng trong mô hình mạng vì mỗi tầng tập trung vào trách nhiệm riêng của mình. Mỗi tầng có thể dựa vào các header để biết cách xử lý và không cần hiểu ý nghĩa dữ liệu của tầng trước.
