---
title: 'Process vs Thread: Những khác biệt chính'
description: 'Hiểu những khác biệt cốt lõi giữa process và thread.'
image: "https://assets.bytebytego.com/diagrams/0304-program-process-thread.png"
createdAt: "2024-03-12"
draft: false
categories:
  - computer-fundamentals
tags:
  - "Operating Systems"
  - "Concurrency"
---

![](https://assets.bytebytego.com/diagrams/0304-program-process-thread.png)

Để hiểu rõ câu hỏi này, trước tiên hãy xem Program là gì. Program là một tệp thực thi chứa tập hợp các chỉ thị và được lưu thụ động trên đĩa. Một program có thể có nhiều process. Ví dụ, trình duyệt Chrome tạo một process riêng cho mỗi tab.

Process nghĩa là một program đang được thực thi. Khi một program được nạp vào bộ nhớ và trở nên hoạt động, nó trở thành một process. Process cần một số tài nguyên thiết yếu như thanh ghi (register), program counter và stack.

Thread là đơn vị thực thi nhỏ nhất bên trong một process.

Quá trình sau giải thích mối quan hệ giữa program, process và thread.

1.  Program chứa một tập chỉ thị.

2.  Program được nạp vào bộ nhớ. Nó trở thành một hoặc nhiều process đang chạy.

3.  Khi một process khởi động, nó được cấp bộ nhớ và tài nguyên. Một process có thể có một hoặc nhiều thread. Ví dụ, trong ứng dụng Microsoft Word, một thread có thể phụ trách kiểm tra chính tả và thread khác chèn văn bản vào tài liệu.

## Những khác biệt chính giữa process và thread:

*   Process thường độc lập, còn thread tồn tại như tập con của một process.

*   Mỗi process có không gian bộ nhớ riêng. Các thread thuộc cùng một process chia sẻ cùng vùng nhớ.

*   Process là một thao tác nặng. Tạo và kết thúc process tốn nhiều thời gian hơn.

*   Chuyển đổi ngữ cảnh (context switching) giữa các process tốn kém hơn.

*   Giao tiếp giữa các thread nhanh hơn.
