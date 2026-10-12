---
title: 'Thiết kế Stack Overflow như thế nào'
description: 'Khám phá kiến trúc của Stack Overflow và các cân nhắc khi thiết kế.'
image: 'https://assets.bytebytego.com/diagrams/0343-stack-overflow-architecture.png'
createdAt: '2024-02-20'
draft: false
categories:
  - real-world-case-studies
tags:
  - System Design
  - Architecture
---

![Hình ảnh](https://assets.bytebytego.com/diagrams/0343-stack-overflow-architecture.png)

Nếu câu trả lời của bạn là server đặt tại chỗ (on-premise) và monolith, bạn có thể sẽ trượt phỏng vấn, nhưng đó lại chính là cách nó được xây dựng trên thực tế!

**Mọi người nghĩ nó nên trông như thế nào**
Người phỏng vấn có lẽ đang mong đợi điều gì đó giống phần bên trái.

*   Dùng microservice để phân rã hệ thống thành các thành phần nhỏ.
*   Mỗi service có cơ sở dữ liệu riêng. Dùng cache thật nhiều.
*   Service được shard.
*   Các service giao tiếp bất đồng bộ với nhau qua message queue.
*   Service được triển khai bằng Event Sourcing kết hợp CQRS.
*   Khoe kiến thức về hệ phân tán như eventual consistency, định lý CAP, v.v.

**Thực tế nó là gì**
Stack Overflow phục vụ toàn bộ lưu lượng chỉ với 9 web server đặt tại chỗ, và nó là monolith! Nó có server riêng và không chạy trên cloud.

Điều này đi ngược lại mọi niềm tin phổ biến hiện nay của chúng ta.
