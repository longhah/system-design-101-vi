---
title: 'Cách xử lý lỗi khi gửi request trên web'
description: 'Tìm hiểu cách xử lý lỗi HTTP ở cả phía client và phía server.'
image: "https://assets.bytebytego.com/diagrams/0144-client-handle-error.png"
createdAt: "2024-02-13"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Error Handling"
  - "Web Requests"
---

![Xử lý lỗi khi gửi request trên web](https://assets.bytebytego.com/diagrams/0144-client-handle-error.png)

Làm thế nào để xử lý lỗi HTTP cho đúng ở phía trình duyệt? Và khi lỗi nằm ở phía client, phía server nên xử lý ra sao cho hợp lý?

Từ góc nhìn của trình duyệt, cách đơn giản nhất là thử lại và hy vọng lỗi tự biến mất. Trong một hệ thống mạng phân tán thì đây là ý tưởng không tồi, nhưng ta cũng phải rất cẩn thận để không làm mọi thứ tệ hơn. Có hai nguyên tắc chung:

*   Với mã lỗi HTTP 4XX, không thử lại.

*   Với mã lỗi HTTP 5XX, hãy thử lại một cách thận trọng.

Vậy trình duyệt cần làm những gì một cách thận trọng? Chắc chắn ta không nên dồn dập request thử lại làm quá tải server. Một thuật toán tên là exponential backoff có thể giúp ích. Nó kiểm soát hai thứ:

*   Khoảng thời gian chờ giữa hai lần thử lại. Khoảng chờ này sẽ tăng theo cấp số nhân.

*   Số lần thử lại thường có giới hạn.

Liệu mọi trình duyệt đều xử lý logic thử lại một cách mượt mà? Nhiều khả năng là không. Vì vậy server phải tự bảo vệ mình. Một cách phổ biến để kiểm soát luồng request HTTP là đặt một gateway điều tiết luồng (flow control gateway) phía trước server. Nó cung cấp hai công cụ hữu ích:

*   **Rate limiter:** giới hạn tần suất một request có thể được gửi. Có hai lựa chọn hơi khác nhau là token bucket và leaky bucket.

*   **Circuit breaker:** dừng luồng HTTP ngay lập tức khi vượt ngưỡng lỗi. Sau một khoảng thời gian nhất định, nó chỉ cho một lượng nhỏ lưu lượng HTTP đi qua. Nếu mọi thứ diễn ra tốt, nó sẽ dần dần mở cho toàn bộ lưu lượng HTTP đi qua.

Với exponential backoff ở phía trình duyệt và một gateway điều tiết luồng ở phía server, ta có thể xử lý hiệu quả các lỗi tạm thời. Những vấn đề còn lại là lỗi thật sự và cần được khắc phục một cách kỹ lưỡng.
