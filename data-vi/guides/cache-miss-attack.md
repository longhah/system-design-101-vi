---
title: 'Tấn công Cache Miss'
description: 'Tìm hiểu tấn công cache miss, tác động và cách giảm thiểu.'
image: "https://assets.bytebytego.com/diagrams/0128-cache-miss-attack.png"
createdAt: "2024-02-27"
draft: false
categories:
  - caching-performance
tags:
  - "Caching"
  - "Security"
---

![](https://assets.bytebytego.com/diagrams/0128-cache-miss-attack.png)

Caching rất tuyệt nhưng không miễn phí, giống nhiều thứ khác trong cuộc sống.

Một trong các vấn đề là 𝐂𝐚𝐜𝐡𝐞 𝐌𝐢𝐬𝐬 𝐀𝐭𝐭𝐚𝐜𝐤 (nếu thuật ngữ này chưa chính xác, mong bạn góp ý). Đó là tình huống dữ liệu cần lấy không tồn tại trong cơ sở dữ liệu và cũng không có trong cache. Vì vậy mọi yêu cầu cuối cùng đều chạm vào cơ sở dữ liệu, làm mất tác dụng của cache. Nếu người dùng độc hại gửi hàng loạt truy vấn với các khoá như vậy, cơ sở dữ liệu có thể dễ dàng bị quá tải.

Sơ đồ trên minh hoạ quy trình này.

## Giải pháp

Có hai cách thường dùng để giải quyết vấn đề này:

*   **Cache các khoá có giá trị null.** Đặt TTL (Time to Live) ngắn cho các khoá có giá trị null.

*   **Dùng Bloom filter.** Bloom filter là cấu trúc dữ liệu có thể nhanh chóng cho biết một phần tử có nằm trong tập hợp hay không. Nếu khoá tồn tại, yêu cầu đi vào cache trước rồi truy vấn cơ sở dữ liệu nếu cần. Nếu khoá không có trong tập dữ liệu, nghĩa là khoá không tồn tại trong cache/cơ sở dữ liệu. Khi đó truy vấn sẽ không chạm tới tầng cache hay cơ sở dữ liệu.
