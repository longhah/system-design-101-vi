---
title: 'Orchestration vs. Choreography trong Microservices'
description: 'Khám phá orchestration và choreography cho sự cộng tác giữa các microservice.'
image: "https://assets.bytebytego.com/diagrams/0113-orchestration-vs-choreography-microservices.png"
createdAt: "2024-02-21"
draft: false
categories:
  - software-architecture
tags:
  - Microservices
  - Architecture
---

![](https://assets.bytebytego.com/diagrams/0113-orchestration-vs-choreography-microservices.png)

Các microservice cộng tác và tương tác với nhau như thế nào?

Có hai cách: 𝐨𝐫𝐜𝐡𝐞𝐬𝐭𝐫𝐚𝐭𝐢𝐨𝐧 và 𝐜𝐡𝐨𝐫𝐞𝐨𝐠𝐫𝐚𝐩𝐡𝐲.

Choreography giống như có một biên đạo múa đặt ra mọi quy tắc. Sau đó các vũ công trên sân khấu (các microservice) tương tác theo những quy tắc đó. Service choreography mô tả việc trao đổi thông điệp và các quy tắc mà các microservice tương tác với nhau.

Orchestration thì khác. Orchestrator đóng vai trò trung tâm quyền lực. Nó chịu trách nhiệm gọi và kết hợp các service. Nó mô tả sự tương tác giữa tất cả các service tham gia. Nó giống như một nhạc trưởng dẫn dắt các nhạc công trong một bản giao hưởng. Mô hình orchestration cũng bao gồm việc quản lý transaction giữa các service khác nhau.

## Lợi ích của orchestration:

*   **Độ tin cậy** - orchestration có sẵn cơ chế quản lý transaction và xử lý lỗi, trong khi choreography là giao tiếp điểm-điểm và các tình huống chịu lỗi phức tạp hơn nhiều.

*   **Khả năng mở rộng** - khi thêm một service mới vào orchestration, chỉ orchestrator cần sửa quy tắc tương tác, trong khi với choreography thì tất cả các service tương tác đều phải sửa.

## Một số hạn chế của orchestration:

*   **Hiệu năng** - mọi service nói chuyện qua một orchestrator tập trung, nên độ trễ cao hơn so với choreography. Ngoài ra, throughput bị giới hạn bởi năng lực của orchestrator.

*   **Điểm hỏng đơn lẻ** - nếu orchestrator gặp sự cố, không service nào có thể nói chuyện với nhau. Để giảm thiểu điều này, orchestrator phải có tính sẵn sàng cao.

Ví dụ thực tế: Netflix Conductor là một microservice orchestrator và bạn có thể đọc thêm chi tiết về thiết kế orchestrator.
