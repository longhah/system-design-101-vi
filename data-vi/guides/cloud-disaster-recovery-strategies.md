---
title: 'Chiến lược khôi phục thảm hoạ trên đám mây'
description: 'Khám phá các chiến lược khôi phục thảm hoạ trên đám mây: RTO, RPO và các cách tiếp cận chính.'
image: "https://assets.bytebytego.com/diagrams/0050-cloud-disaster-recovery-strategies.png"
createdAt: "2024-01-29"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - "Cloud Computing"
  - "Disaster Recovery"
---

![](https://assets.bytebytego.com/diagrams/0050-cloud-disaster-recovery-strategies.png)

Một kế hoạch khôi phục thảm hoạ (Disaster Recovery - DR) hiệu quả không chỉ là biện pháp phòng ngừa mà là điều bắt buộc.

Chìa khoá của mọi chiến lược DR vững chắc nằm ở việc hiểu và đặt ra hai mốc then chốt: Recovery Time Objective (RTO) và Recovery Point Objective (RPO).

*   **Recovery Time Objective (RTO)** là khoảng thời gian tối đa chấp nhận được mà ứng dụng hoặc mạng của bạn có thể ngoại tuyến sau thảm hoạ.

*   **Recovery Point Objective (RPO)** thì cho biết lượng dữ liệu mất tối đa chấp nhận được, tính theo thời gian.

Hãy khám phá bốn chiến lược DR được áp dụng rộng rãi:

## Chiến lược Backup and Restore:

Phương pháp này gồm việc sao lưu dữ liệu và hệ thống thường xuyên để hỗ trợ khôi phục sau thảm hoạ.

*   **RTO điển hình:** Từ vài giờ đến vài ngày.
*   **RPO điển hình:** Từ vài giờ cho đến thời điểm của bản sao lưu thành công gần nhất.

## Cách tiếp cận Pilot Light:

Giữ các thành phần quan trọng ở chế độ sẵn sàng kích hoạt, cho phép mở rộng nhanh khi có thảm hoạ.

*   **RTO điển hình:** Từ vài phút đến vài giờ.
*   **RPO điển hình:** Phụ thuộc tần suất đồng bộ dữ liệu.

## Giải pháp Warm Standby:

Thiết lập môi trường bán hoạt động với dữ liệu hiện tại để giảm thời gian khôi phục.

*   **RTO điển hình:** Thường từ vài phút đến vài giờ.
*   **RPO điển hình:** Đến vài phút hoặc vài giờ gần nhất.

## Hot Site / Cấu hình Multi-Site:

Đảm bảo một môi trường nhân bản hoạt động đầy đủ, chạy song song với hệ thống chính.

*   **RTO điển hình:** Gần như tức thì, thường chỉ vài phút.
*   **RPO điển hình:** Cực kỳ nhỏ, thường chỉ cũ vài giây.
