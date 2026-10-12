---
title: 'Email được chuyển đến như thế nào?'
description: 'Khám phá hành trình của một email, từ người gửi đến người nhận, từng bước một.'
image: "https://assets.bytebytego.com/diagrams/0185-email-deliver.png"
createdAt: "2024-02-28"
draft: false
categories:
  - how-it-works
tags:
  - EmailProtocols
  - EmailDelivery
---

Bạn có biết một email được chuyển đến như thế nào không?

Khi lần đầu hiểu ra email giống thư "ốc sên" truyền thống đến mức nào, tôi đã rất ngạc nhiên. Có thể bạn cũng vậy. Để tôi giải thích.

![](https://assets.bytebytego.com/diagrams/0185-email-deliver.png)

Trong thế giới vật lý, nếu tôi muốn gửi một tấm bưu thiếp cho bạn mình, tôi sẽ bỏ nó vào hòm thư gần đó. Bưu điện thu thư định kỳ và chuyển nó đến bưu điện đích. Bưu điện này sau đó bỏ tấm bưu thiếp vào hòm thư của bạn tôi. Quá trình này thường mất vài ngày và bạn tôi nhận được lời cảm ơn của tôi trên giấy.

Email hoạt động theo cách tương tự. Thuật ngữ thay đổi vì đây là giải pháp dựa trên internet, nhưng nguyên lý cơ bản vẫn như vậy:

*   Thay vì bỏ thư vào hòm thư, người gửi đẩy email đến Sender Mail Server bằng MUA (mail user agent), như Outlook hoặc Gmail.

*   Thay vì dùng bưu điện để chuyển thư, MTA (mail transmission agent) chuyển tiếp email. Nó giao tiếp qua giao thức SMTP.

Email được Receiver Mail Server nhận. Nó lưu email vào Mailbox bằng MDA (mail delivery agent). Người nhận dùng MUA để lấy email qua giao thức POP3/IMAP.
