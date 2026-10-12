---
title: '10 nguyên tắc lập trình tốt để nâng cao chất lượng code'
description: 'Nâng cao chất lượng code với 10 nguyên tắc lập trình thiết yếu.'
image: "https://assets.bytebytego.com/diagrams/0051-10-good-coding-principles.png"
createdAt: "2024-03-15"
draft: false
categories:
  - software-development
tags:
  - "coding practices"
  - "software quality"
---

![](https://assets.bytebytego.com/diagrams/0051-10-good-coding-principles.png)

Phát triển phần mềm đòi hỏi thiết kế hệ thống tốt và chuẩn lập trình tốt. Sơ đồ dưới đây liệt kê 10 nguyên tắc lập trình tốt.

## 1. Tuân thủ quy chuẩn code

Khi viết code, điều quan trọng là tuân theo các quy chuẩn đã được ngành công nghiệp thiết lập, như "PEP 8", "Google Java Style". Việc tuân thủ một bộ quy chuẩn thống nhất đảm bảo chất lượng code nhất quán và dễ đọc.

## 2. Tài liệu và comment

Code tốt cần được ghi tài liệu và comment rõ ràng để giải thích logic phức tạp và các quyết định. Comment nên giải thích lý do chọn một cách tiếp cận ("Why") thay vì chỉ mô tả chính xác việc đang làm ("What"). Tài liệu và comment cần rõ ràng, ngắn gọn và được cập nhật liên tục.

## 3. Tính vững chắc (Robustness)

Code tốt phải xử lý được nhiều tình huống và đầu vào bất ngờ mà không bị crash hay cho kết quả khó đoán. Cách phổ biến nhất là bắt và xử lý exception.

## 4. Tuân theo nguyên tắc SOLID

"Single Responsibility", "Open/Closed", "Liskov Substitution", "Interface Segregation" và "Dependency Inversion" - năm nguyên tắc này (gọi tắt là SOLID) là nền tảng để viết code có khả năng mở rộng và dễ bảo trì.

## 5. Dễ kiểm thử

Khả năng kiểm thử của phần mềm đặc biệt quan trọng. Code tốt phải dễ test, bằng cách giảm độ phức tạp của từng thành phần và hỗ trợ kiểm thử tự động để đảm bảo nó hoạt động đúng như mong đợi.

## 6. Trừu tượng hoá (Abstraction)

Trừu tượng hoá đòi hỏi ta trích xuất logic cốt lõi và che giấu độ phức tạp, giúp code linh hoạt và tổng quát hơn. Code tốt nên có mức trừu tượng vừa phải: không thiết kế quá đà, nhưng cũng không bỏ qua khả năng mở rộng và bảo trì lâu dài.

## 7. Dùng design pattern, nhưng đừng thiết kế quá mức

Design pattern giúp giải quyết một số vấn đề phổ biến. Tuy nhiên, mỗi pattern có bối cảnh áp dụng riêng. Lạm dụng hoặc dùng sai design pattern có thể khiến code phức tạp và khó hiểu hơn.

## 8. Giảm phụ thuộc toàn cục

Nếu dùng biến và instance toàn cục, ta dễ sa lầy vào các phụ thuộc và việc quản lý trạng thái rối rắm. Code tốt nên dựa vào trạng thái cục bộ và truyền tham số. Hàm không nên có tác dụng phụ (side effect).

## 9. Refactor liên tục

Code tốt là code dễ bảo trì và mở rộng. Refactor liên tục giúp giảm nợ kỹ thuật bằng cách phát hiện và sửa vấn đề càng sớm càng tốt.

## 10. Bảo mật là ưu tiên hàng đầu

Code tốt phải tránh các lỗ hổng bảo mật phổ biến.
