---
title: 'Giải thích CI/CD Pipeline đơn giản'
description: 'Tìm hiểu về CI/CD pipeline, các giai đoạn và lợi ích trong phân phối phần mềm.'
image: "https://assets.bytebytego.com/diagrams/0140-ci-cd-pipeline.png"
createdAt: "2024-03-16"
draft: false
categories:
  - devops-cicd
tags:
  - "CI/CD"
  - "DevOps"
---

![diagram](https://assets.bytebytego.com/diagrams/0140-ci-cd-pipeline.png)

## SDLC với CI/CD

Vòng đời phát triển phần mềm (SDLC) gồm nhiều giai đoạn chính: phát triển, kiểm thử, triển khai và bảo trì. CI/CD tự động hoá và tích hợp các giai đoạn này để phát hành nhanh và đáng tin cậy hơn.

Khi code được đẩy lên git repository, nó kích hoạt quy trình build và kiểm thử tự động. Các test case end-to-end (e2e) được chạy để xác thực code. Nếu test đạt, code có thể được tự động triển khai lên staging/production. Nếu phát hiện vấn đề, code được trả về giai đoạn phát triển để sửa lỗi. Sự tự động hoá này mang lại phản hồi nhanh cho lập trình viên và giảm rủi ro lỗi trên production.

## Khác biệt giữa CI và CD

Continuous Integration (CI) tự động hoá quá trình build, kiểm thử và merge. Nó chạy test mỗi khi code được commit để sớm phát hiện vấn đề tích hợp. Điều này khuyến khích commit code thường xuyên và phản hồi nhanh.

Continuous Delivery (CD) tự động hoá các quy trình phát hành như thay đổi hạ tầng và triển khai. Nó đảm bảo phần mềm có thể được phát hành đáng tin cậy bất cứ lúc nào thông qua các workflow tự động. CD cũng có thể tự động hoá các bước kiểm thử thủ công và phê duyệt cần có trước khi triển khai lên production.

## CI/CD Pipeline

Một CI/CD pipeline điển hình có nhiều giai đoạn liên kết với nhau:

*   Lập trình viên commit thay đổi code lên source control

*   CI server phát hiện thay đổi và kích hoạt build

*   Code được biên dịch, kiểm thử (unit test, integration test)

*   Kết quả test được báo cho lập trình viên

*   Nếu thành công, artifact được triển khai lên môi trường staging

*   Có thể kiểm thử thêm trên staging trước khi phát hành

*   Hệ thống CD triển khai các thay đổi đã duyệt lên production
