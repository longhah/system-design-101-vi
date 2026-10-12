---
title: 'Blocking và Non-Blocking Queue'
description: 'Khám phá hàng đợi blocking và non-blocking, sự khác biệt và cách triển khai.'
image: "https://assets.bytebytego.com/diagrams/0088-blocking-noblocking-queue.jpeg"
createdAt: "2024-02-25"
draft: false
categories:
  - software-development
tags:
  - Concurrency
  - Data Structures
---

![](https://assets.bytebytego.com/diagrams/0088-blocking-noblocking-queue.jpeg)

Làm sao triển khai một hàng đợi **non-blocking**? Thuật toán blocking và non-blocking khác nhau thế nào?

Các thuật ngữ khi bàn về thuật toán blocking và non-blocking có thể gây nhầm lẫn, nên hãy bắt đầu bằng việc ôn lại thuật ngữ trong lĩnh vực đồng thời (concurrency) qua một sơ đồ.

## Thuật toán Blocking và Non-Blocking

*   **Blocking**

    Thuật toán blocking dùng lock. Thread A giành lock trước, và Thread B có thể phải chờ rất lâu nếu Thread A bị treo khi đang giữ lock. Thuật toán này có thể khiến Thread B bị đói (starve).

*   **Non-blocking**

    Thuật toán non-blocking cho phép Thread A truy cập hàng đợi, nhưng Thread A phải hoàn thành tác vụ trong một số bước nhất định. Các thread khác như Thread B vẫn có thể bị đói do bị từ chối.

Đây là **khác biệt** chính giữa thuật toán blocking và non-blocking: thuật toán blocking chặn Thread B cho đến khi lock được giải phóng. Thuật toán non-blocking thông báo cho Thread B rằng truy cập bị từ chối.

*   **Starvation-free**

    Thread Starvation nghĩa là một thread không giành được quyền truy cập vào một số tài nguyên dùng chung và không thể tiếp tục. Starvation-free nghĩa là tình huống này không xảy ra.

*   **Wait-free**

    Mọi thread đều hoàn thành tác vụ trong số bước hữu hạn.

𝘞𝘢𝘪𝘵-𝘧𝘳𝘦𝘦 = 𝘕𝘰𝘯-𝘉𝘭𝘰𝘤𝘬𝘪𝘯𝘨 + 𝘚𝘵𝘢𝘳𝘷𝘢𝘵𝘪𝘰𝘯-𝘧𝘳𝘦𝘦

## Triển khai Non-Blocking Queue

Ta có thể dùng Compare and Swap (CAS) để triển khai hàng đợi non-blocking. Sơ đồ dưới đây minh hoạ thuật toán.

## Lợi ích

1.  Không treo thread. Thread B nhận được phản hồi ngay và có thể quyết định làm gì tiếp theo. Nhờ vậy độ trễ của thread giảm đáng kể.

2.  Không deadlock. Thread A và B không chờ lock được giải phóng, nên không thể xảy ra deadlock.
