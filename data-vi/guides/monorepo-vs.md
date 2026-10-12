---
title: 'Monorepo vs. Microrepo: Cách nào tốt hơn?'
description: 'Khám phá cách tiếp cận monorepo và microrepo trong quản lý code.'
image: "https://assets.bytebytego.com/diagrams/0279-monorepo-microrepo.png"
createdAt: "2024-02-12"
draft: false
categories:
  - "cloud-distributed-systems"
tags:
  - "Monorepo"
  - "Microservices"
---

![](https://assets.bytebytego.com/diagrams/0279-monorepo-microrepo.png)

Vì sao các công ty khác nhau lại chọn những phương án khác nhau?

## Bạn có tin rằng Google, Meta, Uber và Airbnb đặt gần như toàn bộ code của họ vào một repository?

Cách làm này gọi là monorepo. Bài viết khách mời của [Xiong Wang](https://www.linkedin.com/in/wangxiong/).

Monorepo không phải điều mới mẻ; Linux và Windows đều được tạo ra bằng Monorepo. Để cải thiện khả năng mở rộng và tốc độ build, Google đã phát triển chuỗi công cụ nội bộ riêng để mở rộng nhanh hơn cùng những tiêu chuẩn chất lượng code nghiêm ngặt để giữ tính nhất quán.

Amazon và Netflix là những đại diện tiêu biểu của triết lý Microservice. Cách tiếp cận này đương nhiên tách code của từng service vào các repository riêng. Nó mở rộng nhanh hơn nhưng có thể dẫn tới những vấn đề đau đầu về quản trị về sau.

Trong Monorepo, mỗi service là một thư mục, và mỗi thư mục có file cấu hình BUILD cùng cơ chế phân quyền OWNERS. Mỗi thành viên của service chịu trách nhiệm cho thư mục của mình.

Ngược lại, trong Microrepo, mỗi service chịu trách nhiệm cho repository của mình, với cấu hình build và quyền thường được thiết lập cho toàn bộ repository.

Trong Monorepo, các dependency được chia sẻ trên toàn bộ codebase bất kể nghiệp vụ của bạn là gì, nên khi có bản nâng cấp phiên bản, mọi codebase đều nâng cấp phiên bản của mình.

Trong Microrepo, các dependency được kiểm soát trong từng repository. Các nhóm nghiệp vụ tự chọn thời điểm nâng cấp phiên bản theo kế hoạch riêng.

Monorepo có một chuẩn cho việc check-in. Quy trình review code của Google nổi tiếng là đặt ra tiêu chuẩn cao, đảm bảo chất lượng nhất quán cho Monorepo, bất kể nghiệp vụ nào.

Microrepo có thể tự đặt tiêu chuẩn riêng hoặc áp dụng tiêu chuẩn chung bằng cách đưa vào những thực hành tốt nhất. Nó mở rộng nhanh hơn cho nghiệp vụ, nhưng chất lượng code có thể có chút khác biệt.

Kỹ sư Google đã tạo ra Bazel, còn Meta tạo ra Buck. Ngoài ra còn có những công cụ mã nguồn mở khác, bao gồm Nix, Lerna và nhiều thứ khác.

Qua nhiều năm, Microrepo có nhiều công cụ được hỗ trợ hơn, bao gồm Maven và Gradle cho Java, NPM cho NodeJS, CMake cho C/C++, cùng nhiều công cụ khác.
