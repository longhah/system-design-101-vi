---
title: 'Hệ thống build của Amazon: Brazil'
description: 'Khám phá hệ thống build Brazil của Amazon với cách cộng tác dựa trên micro-repo.'
image: "https://assets.bytebytego.com/diagrams/0069-amazon-build-system.jpeg"
createdAt: "2024-02-17"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - Build Systems
  - Amazon
---

![](https://assets.bytebytego.com/diagrams/0069-amazon-build-system.jpeg)

Khám phá hệ thống build sáng tạo của Amazon – Brazil.

Mô hình sở hữu của Amazon yêu cầu mỗi nhóm tự quản lý repository của mình, nhờ đó đổi mới diễn ra nhanh hơn. Amazon đã tạo ra một hệ thống build độc đáo tên là Brazil nhằm nâng cao năng suất và thúc đẩy cách cộng tác dựa trên micro-repo. Hệ thống này thật sự đáng để tìm hiểu!

Với Brazil, lập trình viên có thể tập trung viết code và tạo một file cấu hình build dễ hiểu. Hệ thống build sau đó xử lý artifact đầu ra một cách nhất quán và lặp lại được. Cấu hình build giảm thiểu yêu cầu build, bao gồm ngôn ngữ, phiên bản, dependency, phiên bản chính, và cuối cùng là cách giải quyết xung đột phiên bản.

Với build cục bộ, công cụ build Brazil diễn giải cấu hình build như một đồ thị có hướng không chu trình (DAG), lấy các package từ không gian riêng (VersionSet) của myservice gọi là myservice-cpp-version-set, sinh cấu hình build theo từng ngôn ngữ, và dùng công cụ build tương ứng để tạo artifact đầu ra.

Version set là tập hợp các phiên bản package, cung cấp không gian riêng cho package và các dependency của nó. Khi thêm một dependency package mới, nó cũng phải được hợp nhất vào không gian riêng này. Có một version set mặc định tên là "live", đóng vai trò không gian công khai nơi ai cũng có thể publish bất kỳ phiên bản nào.

Ở phía từ xa, dịch vụ package builder mang lại trải nghiệm trực quan bằng cách chọn một version set và các target cần build. Dịch vụ này hỗ trợ Amazon Linux trên x86, x64 và ARM. Build có thể được khởi tạo thủ công hoặc tự động khi có commit mới trên nhánh master. Package builder đảm bảo tính nhất quán và khả năng tái lập của build, với mỗi lần build đều được snapshot và artifact đầu ra được đánh phiên bản.
