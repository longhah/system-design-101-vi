---
title: 'CAP, BASE, SOLID, KISS, các từ viết tắt này nghĩa là gì?'
description: 'Hiểu các từ viết tắt phổ biến trong thiết kế hệ thống: CAP, BASE, SOLID và KISS.'
image: "https://assets.bytebytego.com/diagrams/0350-cap-base-solid-kiss.png"
createdAt: "2024-03-09"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "System Design"
  - "Software Engineering"
---

Sơ đồ dưới đây giải thích các từ viết tắt phổ biến trong thiết kế hệ thống.

![diagram](https://assets.bytebytego.com/diagrams/0350-cap-base-solid-kiss.png)

*   **CAP**

    Định lý CAP phát biểu rằng bất kỳ kho dữ liệu phân tán nào cũng chỉ có thể cung cấp hai trong ba đảm bảo sau:

    1.  Consistency (Nhất quán) - Mỗi lần đọc nhận được bản ghi mới nhất hoặc một lỗi.
    2.  Availability (Sẵn sàng) - Mỗi yêu cầu đều nhận được phản hồi.
    3.  Partition tolerance (Chịu phân vùng) - Hệ thống tiếp tục hoạt động khi mạng gặp sự cố.

    Tuy nhiên, định lý này bị chỉ trích là quá hẹp cho hệ thống phân tán, và ta không nên dùng nó để phân loại cơ sở dữ liệu. Lỗi mạng chắc chắn sẽ xảy ra trong hệ thống phân tán, và ta phải xử lý điều này trong mọi hệ thống phân tán.

    Bạn có thể đọc thêm trong "Please stop calling databases CP or AP" của Martin Kleppmann.

*   **BASE**

    Mô hình ACID (Atomicity-Consistency-Isolation-Durability) dùng trong cơ sở dữ liệu quan hệ quá nghiêm ngặt với cơ sở dữ liệu NoSQL. Nguyên tắc BASE linh hoạt hơn, chọn tính sẵn sàng thay vì nhất quán. Nó nêu rằng các trạng thái cuối cùng sẽ nhất quán (eventually consistent).

*   **SOLID**

    Nguyên lý SOLID khá nổi tiếng trong OOP. Gồm 5 thành phần.

    1.  SRP (Single Responsibility Principle)
        Mỗi đơn vị code chỉ có một trách nhiệm.

    2.  OCP (Open Close Principle)
        Các đơn vị code nên mở để mở rộng nhưng đóng để sửa đổi.

    3.  LSP (Liskov Substitution Principle)
        Lớp con phải có thể thay thế bằng lớp cơ sở.

    4.  ISP (Interface Segregation Principle)
        Cung cấp nhiều interface với trách nhiệm cụ thể.

    5.  DIP (Dependency Inversion Principle)
        Dùng abstraction để tách rời các phụ thuộc trong hệ thống.

*   **KISS**

    "Keep it simple, stupid!" là nguyên tắc thiết kế được Hải quân Hoa Kỳ ghi nhận lần đầu năm 1960. Nó nêu rằng hầu hết hệ thống hoạt động tốt nhất khi được giữ đơn giản.
