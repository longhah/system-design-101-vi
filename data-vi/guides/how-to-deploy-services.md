---
title: 'Các chiến lược triển khai'
description: 'Khám phá các chiến lược giảm thiểu rủi ro khi triển khai và nâng cấp dịch vụ.'
image: "https://assets.bytebytego.com/diagrams/0166-deployment-strategies.png"
createdAt: "2024-03-10"
draft: false
categories:
  - devops-cicd
tags:
  - "Deployment"
  - "DevOps"
---

![](https://assets.bytebytego.com/diagrams/0166-deployment-strategies.png)

Triển khai hoặc nâng cấp dịch vụ là việc có rủi ro. Trong bài viết này, chúng ta khám phá các chiến lược giảm thiểu rủi ro.

## Triển khai đa dịch vụ

Trong mô hình này, ta triển khai thay đổi mới cho nhiều dịch vụ cùng lúc. Cách này dễ triển khai. Nhưng vì tất cả dịch vụ được nâng cấp cùng lúc, việc quản lý và kiểm thử dependency rất khó. Rollback an toàn cũng khó.

## Triển khai Blue-Green

Với triển khai blue-green, ta có hai môi trường giống hệt nhau: một là staging (blue) và một là production (green). Môi trường staging đi trước production một phiên bản. Sau khi kiểm thử xong ở môi trường staging, lưu lượng người dùng được chuyển sang môi trường staging, và staging trở thành production. Chiến lược triển khai này dễ rollback, nhưng có hai môi trường chất lượng production giống hệt nhau có thể tốn kém.

## Triển khai Canary

Triển khai canary nâng cấp dịch vụ dần dần, mỗi lần cho một tập người dùng con. Nó rẻ hơn triển khai blue-green và dễ rollback. Tuy nhiên, vì không có môi trường staging, ta phải kiểm thử trên production. Quá trình này phức tạp hơn vì ta cần giám sát canary trong khi dần chuyển ngày càng nhiều người dùng khỏi phiên bản cũ.

## A/B Test

Trong A/B test, các phiên bản khác nhau của dịch vụ chạy đồng thời trên production. Mỗi phiên bản chạy một "thí nghiệm" cho một tập người dùng con. A/B test là cách rẻ để kiểm thử tính năng mới trên production. Ta cần kiểm soát quá trình triển khai phòng trường hợp một số tính năng bị đẩy đến người dùng ngoài ý muốn.
