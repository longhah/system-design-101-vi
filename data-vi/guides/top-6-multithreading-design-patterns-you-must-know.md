---
title: 'Top 6 design pattern multithreading bạn nhất định phải biết'
description: 'Khám phá các design pattern multithreading thiết yếu cho lập trình đồng thời.'
image: "https://assets.bytebytego.com/diagrams/0381-top-6-multithreading-design-patterns-you-must-know.png"
createdAt: "2024-02-23"
draft: false
categories:
  - software-development
tags:
  - Concurrency
  - Design Patterns
---

![](https://assets.bytebytego.com/diagrams/0381-top-6-multithreading-design-patterns-you-must-know.png)

Multithreading cho phép một chương trình hoặc tiến trình thực thi nhiều tác vụ cùng lúc. Mỗi tác vụ là một thread. Hãy coi thread như những đơn vị thực thi nhẹ, chia sẻ tài nguyên của tiến trình như không gian bộ nhớ.

Tuy nhiên, multithreading cũng mang đến những phức tạp như đồng bộ hoá, giao tiếp và khả năng xảy ra race condition. Đây chính là lúc các pattern phát huy tác dụng.

## Producer-Consumer Pattern

Pattern này gồm hai loại thread: producer tạo dữ liệu và consumer xử lý dữ liệu đó. Một blocking queue đóng vai trò bộ đệm giữa hai bên.

## Thread Pool Pattern

Trong pattern này, có một pool gồm các worker thread có thể được tái sử dụng để thực thi tác vụ. Dùng pool giúp loại bỏ chi phí tạo và huỷ thread. Rất phù hợp để thực thi số lượng lớn các tác vụ ngắn.

## Futures and Promises Pattern

Trong pattern này, promise là một object giữ kết quả cuối cùng, còn future cung cấp cách truy cập kết quả đó. Rất phù hợp để thực thi các tác vụ chạy lâu một cách đồng thời mà không chặn main thread.

## Monitor Object Pattern

Đảm bảo rằng tại một thời điểm chỉ có một thread được truy cập hoặc sửa đổi một tài nguyên chia sẻ bên trong một object. Điều này giúp ngăn ngừa race condition. Pattern này cần thiết khi bạn phải bảo vệ dữ liệu hoặc tài nguyên chia sẻ khỏi truy cập đồng thời.

## Barrier Pattern

Đồng bộ hoá một nhóm thread. Mỗi thread thực thi cho đến khi gặp điểm barrier trong code rồi bị chặn cho đến khi tất cả thread đều đã đến barrier đó. Lý tưởng cho các tác vụ song song cần đạt đến một giai đoạn cụ thể trước khi bắt đầu giai đoạn tiếp theo.

## Read-Write Lock Pattern

Cho phép nhiều thread đọc từ một tài nguyên chia sẻ nhưng chỉ cho phép một thread ghi vào nó tại một thời điểm. Lý tưởng để quản lý các tài nguyên chia sẻ nơi việc đọc diễn ra thường xuyên hơn ghi.
