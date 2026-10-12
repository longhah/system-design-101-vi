---
title: 'Các mức isolation trong cơ sở dữ liệu'
description: 'Khám phá các mức isolation trong cơ sở dữ liệu và ảnh hưởng của chúng đến tính đồng thời của giao dịch.'
image: "https://assets.bytebytego.com/diagrams/0239-isolation-level.png"
createdAt: "2024-02-03"
draft: false
categories:
  - database-and-storage
tags:
  - "Databases"
  - "Transactions"
---

![](https://assets.bytebytego.com/diagrams/0239-isolation-level.png)

## Chúng được dùng để làm gì?

Isolation trong cơ sở dữ liệu cho phép một giao dịch thực thi như thể không có giao dịch nào khác chạy đồng thời.

Sơ đồ trên minh hoạ bốn mức isolation.

## Các mức isolation

*   **Serializable:** Đây là mức isolation cao nhất. Các giao dịch đồng thời được đảm bảo thực thi tuần tự.

*   **Repeatable Read:** Dữ liệu đọc trong giao dịch giữ nguyên như tại thời điểm giao dịch bắt đầu.

*   **Read Committed:** Thay đổi dữ liệu chỉ có thể được đọc sau khi giao dịch đã commit.

*   **Read Uncommitted:** Thay đổi dữ liệu có thể được các giao dịch khác đọc trước khi giao dịch commit.

Tính isolation được đảm bảo bởi MVCC (Multi-Version Consistency Control) và lock.

## Ví dụ về MVCC

Sơ đồ lấy Repeatable Read làm ví dụ để minh hoạ cách MVCC hoạt động:

Mỗi hàng có hai cột ẩn: transaction\_id và roll\_pointer. Khi giao dịch A bắt đầu, một Read View mới với transaction\_id=201 được tạo. Ngay sau đó, giao dịch B bắt đầu và một Read View mới với transaction\_id=202 được tạo.

Giờ giao dịch A sửa số dư thành 200, một hàng log mới được tạo và roll\_pointer trỏ đến hàng cũ. Trước khi giao dịch A commit, giao dịch B đọc dữ liệu số dư. Giao dịch B thấy transaction\_id 201 chưa commit nên đọc bản ghi đã commit tiếp theo (transaction\_id=200).

Kể cả khi giao dịch A commit, giao dịch B vẫn đọc dữ liệu dựa trên Read View được tạo lúc giao dịch B bắt đầu. Vì vậy giao dịch B luôn đọc dữ liệu với balance=100.
