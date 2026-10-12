---
title: 'Dịch vụ giám sát của Amazon Prime Video'
description: 'Amazon Prime Video tiết kiệm 90% chi phí giám sát khi chuyển sang monolith.'
image: "https://assets.bytebytego.com/diagrams/0328-serverless-to-monolithic.jpeg"
createdAt: "2024-02-23"
draft: false
categories:
  - software-architecture
tags:
  - "Microservices"
  - "System Design"
---

![](https://assets.bytebytego.com/diagrams/0328-serverless-to-monolithic.jpeg)

Vì sao dịch vụ giám sát của Amazon Prime Video chuyển **từ serverless sang monolith**? Làm sao tiết kiệm được 90% chi phí?

Sơ đồ trên cho thấy so sánh kiến trúc trước và sau khi di chuyển.

## Dịch vụ giám sát của Amazon Prime Video là gì?

Dịch vụ Prime Video cần giám sát chất lượng của hàng nghìn luồng phát trực tiếp. Công cụ giám sát tự động phân tích các luồng theo thời gian thực và phát hiện các vấn đề chất lượng như hỏng khối (block corruption), đứng hình và lệch đồng bộ. Đây là quy trình quan trọng cho sự hài lòng của khách hàng.

Có 3 bước: bộ chuyển đổi media, bộ phát hiện lỗi và thông báo thời gian thực.

*   Kiến trúc cũ có vấn đề gì?

    Kiến trúc cũ dựa trên Amazon Lambda, rất tốt để xây dựng dịch vụ nhanh. Tuy nhiên, nó không tiết kiệm chi phí khi chạy ở quy mô lớn. Hai thao tác tốn kém nhất là:

    1.  Luồng điều phối (orchestration) - AWS Step Functions tính phí theo số lần chuyển trạng thái, và luồng điều phối thực hiện nhiều lần chuyển trạng thái mỗi giây.

    2.  Truyền dữ liệu giữa các thành phần phân tán - dữ liệu trung gian được lưu trong Amazon S3 để giai đoạn kế tiếp tải về. Việc tải về có thể rất tốn kém khi khối lượng lớn.

*   Kiến trúc monolith tiết kiệm 90% chi phí

    Kiến trúc monolith được thiết kế để giải quyết vấn đề chi phí. Vẫn có 3 thành phần, nhưng bộ chuyển đổi media và bộ phát hiện lỗi được triển khai trong cùng một tiến trình, tiết kiệm chi phí truyền dữ liệu qua mạng. Đáng ngạc nhiên là thay đổi kiến trúc triển khai này giúp tiết kiệm tới 90% chi phí!

    Đây là một case study thú vị và độc đáo vì microservices đã trở thành lựa chọn thời thượng trong ngành công nghệ. Thật tốt khi có thêm những cuộc thảo luận về việc phát triển kiến trúc và những cuộc thảo luận thẳng thắn hơn về ưu nhược điểm của nó. Việc tách các thành phần thành microservices phân tán đi kèm chi phí.

*   Các lãnh đạo Amazon nói gì?

    CTO Amazon Werner Vogels: "Xây dựng **hệ thống phần mềm có khả năng tiến hoá** là một chiến lược, không phải tôn giáo. Và việc xem xét lại kiến trúc của bạn với tư duy cởi mở là điều bắt buộc."

    Cựu VP Sustainability của Amazon Adrian Cockcroft: "Đội Prime Video đã đi theo con đường mà tôi gọi là **Serverless First**… Tôi không ủng hộ **Serverless Only**."
