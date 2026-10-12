---
title: 'Quản lý dữ liệu nhạy cảm trong hệ thống như thế nào?'
description: 'Bảng tóm tắt quản lý dữ liệu nhạy cảm trong hệ thống.'
image: "https://assets.bytebytego.com/diagrams/0058-cheatsheet-for-managing-sensitive-data.png"
createdAt: "2024-02-25"
draft: false
categories:
  - security
tags:
  - data security
  - data management
---

![](https://assets.bytebytego.com/diagrams/0058-cheatsheet-for-managing-sensitive-data.png)

Bảng tóm tắt dưới đây liệt kê các nguyên tắc.

## Dữ liệu nhạy cảm là gì?

Thông tin nhận dạng cá nhân (PII), thông tin sức khoẻ, tài sản trí tuệ, thông tin tài chính, hồ sơ giáo dục và pháp lý đều là dữ liệu nhạy cảm.

Hầu hết các quốc gia có luật và quy định yêu cầu bảo vệ dữ liệu nhạy cảm. Ví dụ, Quy định chung về bảo vệ dữ liệu (GDPR) của Liên minh châu Âu đặt ra các quy tắc nghiêm ngặt về bảo vệ dữ liệu và quyền riêng tư. Không tuân thủ các quy định như vậy có thể dẫn đến tiền phạt nặng, hành động pháp lý và chế tài đối với đơn vị vi phạm.

Khi thiết kế hệ thống, ta cần thiết kế để bảo vệ dữ liệu.

## Mã hoá & Quản lý khoá

Việc truyền dữ liệu cần được mã hoá bằng SSL. Mật khẩu không nên lưu dạng văn bản thuần.

Với lưu trữ khoá, ta thiết kế các vai trò khác nhau gồm người xin mật khẩu, người quản lý mật khẩu và kiểm toán viên, mỗi người giữ một phần của khoá. Ta cần cả ba khoá để mở một ổ khoá.

## Khử nhạy cảm dữ liệu (Data Desensitization)

Khử nhạy cảm dữ liệu, còn gọi là ẩn danh hoá hay làm sạch dữ liệu, là quá trình loại bỏ hoặc sửa đổi thông tin cá nhân khỏi tập dữ liệu để không thể dễ dàng nhận ra cá nhân. Thực hành này rất quan trọng trong việc bảo vệ quyền riêng tư của cá nhân và đảm bảo tuân thủ luật và quy định bảo vệ dữ liệu. Khử nhạy cảm dữ liệu thường được dùng khi chia sẻ dữ liệu ra bên ngoài, như cho nghiên cứu hoặc phân tích thống kê, hoặc ngay cả nội bộ trong tổ chức, để hạn chế truy cập thông tin nhạy cảm.

Các thuật toán như GCM lưu dữ liệu mã hoá và khoá riêng biệt để hacker không thể giải mã dữ liệu người dùng.

## Quyền dữ liệu tối thiểu

Để bảo vệ dữ liệu nhạy cảm, ta nên cấp quyền tối thiểu cho người dùng. Thường ta thiết kế Role-Based Access Control (RBAC) để hạn chế truy cập cho người dùng được ủy quyền dựa trên vai trò trong tổ chức. Đây là cơ chế kiểm soát truy cập được dùng rộng rãi, giúp đơn giản hoá việc quản lý quyền người dùng, đảm bảo người dùng chỉ truy cập thông tin và tài nguyên cần thiết cho vai trò của họ.

## Quản lý vòng đời dữ liệu

Khi phát triển các sản phẩm dữ liệu như báo cáo hoặc data feed, ta cần thiết kế quy trình duy trì chất lượng dữ liệu. Lập trình viên dữ liệu nên được cấp quyền cần thiết trong quá trình phát triển. Sau khi dữ liệu lên online, quyền truy cập dữ liệu của họ nên được thu hồi.
