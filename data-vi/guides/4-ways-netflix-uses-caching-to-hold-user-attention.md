---
title: '4 cách Netflix dùng caching'
description: 'Khám phá cách Netflix dùng caching để giữ chân người xem.'
image: 'https://assets.bytebytego.com/diagrams/0007-4-ways-netflix-uses-caching.png'
createdAt: '2024-02-25'
draft: false
categories:
  - real-world-case-studies
tags:
  - Caching
  - Netflix
---

![](https://assets.bytebytego.com/diagrams/0007-4-ways-netflix-uses-caching.png)

Mục tiêu của Netflix là giữ bạn xem càng lâu càng tốt. Nhưng khả năng tập trung điển hình của người dùng chỉ khoảng 90 giây.

Họ dùng EVCache (một kho khoá-giá trị phân tán) để giảm độ trễ nhằm người dùng không mất hứng thú.

Tuy nhiên, EVCache có nhiều trường hợp sử dụng tại Netflix.

*   **Lookaside Cache**

    Khi ứng dụng cần dữ liệu, nó thử EVCache client trước, nếu dữ liệu không có trong cache thì sẽ gọi dịch vụ backend và cơ sở dữ liệu Cassandra để lấy.

    Dịch vụ cũng giữ cache được cập nhật cho các yêu cầu sau.

*   **Kho dữ liệu tạm thời (Transient Data Store)**

    Netflix dùng EVCache để theo dõi dữ liệu tạm thời như thông tin phiên phát (playback session).

    Một dịch vụ ứng dụng có thể bắt đầu phiên, dịch vụ khác cập nhật phiên, và cuối cùng phiên được đóng lại.

*   **Kho chính (Primary Store)**

    Mỗi đêm Netflix chạy các hệ thống tiền tính toán quy mô lớn để tính toán một trang chủ hoàn toàn mới cho từng hồ sơ của từng người dùng, dựa trên lịch sử xem và gợi ý.

    Toàn bộ dữ liệu đó được ghi vào cụm EVCache, từ đó các dịch vụ online đọc dữ liệu và dựng trang chủ.

*   **Dữ liệu lưu lượng lớn (High Volume Data)**

    Netflix có dữ liệu được truy cập với lưu lượng rất cao và cũng cần tính sẵn sàng cao. Ví dụ: các chuỗi giao diện và bản dịch hiển thị trên trang chủ Netflix.

    Một tiến trình riêng tính toán và đẩy chuỗi giao diện vào EVCache bất đồng bộ, từ đó ứng dụng có thể đọc với độ trễ thấp và tính sẵn sàng cao.
