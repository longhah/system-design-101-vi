---
title: 'Tự động sửa lỗi ở quy mô của Meta'
description: 'Cách tiếp cận sửa lỗi tự động ở quy mô lớn của Meta với SapFix.'
image: 'https://assets.bytebytego.com/diagrams/0193-fixing-bugs-automatically-at-meta-scale.png'
createdAt: '2024-02-16'
draft: false
categories:
  - real-world-case-studies
tags:
  - Automation
  - Debugging
---

![](https://assets.bytebytego.com/diagrams/0193-fixing-bugs-automatically-at-meta-scale.png)

Sẽ tuyệt nếu một hệ thống có thể tự động phát hiện và sửa lỗi cho ta?

Meta đã công bố một bài báo về cách họ tự động hoá việc sửa lỗi đầu-cuối ở quy mô Facebook. Hãy xem kỹ hơn.

Mục tiêu của công cụ SapFix là đơn giản hoá việc debug bằng cách tự động sinh bản sửa cho các vấn đề cụ thể.

SapFix thành công đến đâu?

Một số thông tin đã được công bố:

*   Được dùng trên sáu ứng dụng chính trong họ ứng dụng Facebook (Facebook, Messenger, Instagram, FBLite, Workplace và Workchat). Mỗi ứng dụng có hàng chục triệu dòng code

*   Nó đã sinh 165 bản vá cho 57 sự cố crash trong giai đoạn thử nghiệm 90 ngày

*   Thời gian trung vị từ lúc phát hiện lỗi đến lúc gửi bản sửa cho con người duyệt là 69 phút.

Cách SapFix thực sự hoạt động:

1.  Lập trình viên gửi thay đổi để review bằng Phabricator (hệ thống CI của Facebook)
2.  SapFix chọn các test case phù hợp từ Sapienz (hệ thống thiết kế test case tự động của Facebook) và chạy chúng trên Diff được gửi để review
3.  Khi SapFix phát hiện crash do Diff, nó thử sinh các bản sửa tiềm năng. Có 4 loại bản sửa: template, mutation, revert toàn bộ và revert một phần.
4.  Để sinh bản sửa, SapFix chạy test trên các bản build đã vá và kiểm tra cái nào hoạt động. Hãy coi như giải câu đố bằng cách thử các mảnh ghép khác nhau.
5.  Sau khi các bản vá được kiểm thử, SapFix chọn một bản vá ứng viên và gửi cho người review qua Phabricator.
6.  Người review chính là lập trình viên đã tạo thay đổi gây ra crash. Lập trình viên này thường có ngữ cảnh kỹ thuật tốt nhất. Các kỹ sư khác cũng được đăng ký theo dõi Diff đề xuất.
7.  Lập trình viên có thể chấp nhận bản vá do SapFix đề xuất. Tuy nhiên, họ cũng có thể từ chối và bỏ bản sửa.
