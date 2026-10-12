---
title: 'Bảng ghi nhớ phân tích log'
description: 'Hướng dẫn tiện lợi về các lệnh phân tích log để phân tích log hiệu quả.'
image: "https://assets.bytebytego.com/diagrams/0263-log-parsing.png"
createdAt: "2024-03-12"
draft: false
categories:
  - devops-cicd
tags:
  - "Log Analysis"
  - "Command Line"
---

![](https://assets.bytebytego.com/diagrams/0263-log-parsing.png)

Sơ đồ dưới đây liệt kê 6 lệnh phân tích log phổ biến nhất.

## Các lệnh phân tích log

*   **GREP**

    GREP tìm trong các file đầu vào đã cho, chọn ra những dòng khớp với một hoặc nhiều mẫu.

*   **CUT**

    CUT cắt ra những phần được chọn của mỗi dòng trong từng file và ghi chúng ra đầu ra tiêu chuẩn.

*   **SED**

    SED đọc các file đã chỉ định và sửa đổi đầu vào theo danh sách lệnh đã cho.

*   **AWK**

    AWK quét từng file đầu vào để tìm những dòng khớp với bất kỳ mẫu nào trong một tập mẫu.

*   **SORT**

    SORT sắp xếp file văn bản và file nhị phân theo dòng.

*   **UNIQ**

    UNIQ đọc file đầu vào đã chỉ định, so sánh các dòng liền kề và ghi một bản sao của mỗi dòng duy nhất ra file đầu ra.

Những lệnh này thường được dùng kết hợp để nhanh chóng tìm ra thông tin hữu ích từ các file log. Ví dụ, các lệnh dưới đây liệt kê các mốc thời gian (cột 2) khi có exception xảy ra với xxService.

```bash
grep “xxService” service.log | grep “Exception” | cut -d” “ -f 2
```
