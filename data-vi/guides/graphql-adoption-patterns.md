---
title: 'Các mô hình áp dụng GraphQL'
description: 'Khám phá 4 mô hình áp dụng GraphQL phổ biến cho nhóm của bạn.'
image: 'https://assets.bytebytego.com/diagrams/0208-graphql-adoption-patterns.png'
createdAt: '2024-02-13'
draft: false
categories:
  - api-web-development
tags:
  - GraphQL
  - API
---

![](https://assets.bytebytego.com/diagrams/0208-graphql-adoption-patterns.png)

Thông thường, các nhóm bắt đầu hành trình GraphQL với kiến trúc cơ bản, trong đó ứng dụng client truy vấn một GraphQL server duy nhất.

Tuy nhiên, có nhiều mô hình khác:

*   **GraphQL phía Client**

    Client bọc các API hiện có sau một endpoint GraphQL duy nhất. Cách này cải thiện trải nghiệm lập trình viên nhưng client vẫn phải gánh chi phí hiệu năng khi tổng hợp dữ liệu.

*   **GraphQL với BFF**

    BFF (Backend-for-Frontends) thêm một lớp mới, mỗi client có một dịch vụ BFF riêng. GraphQL rất phù hợp để xây dựng lớp trung gian hướng tới client.

    Hiệu năng và trải nghiệm lập trình viên cho client được cải thiện nhưng phải đánh đổi bằng việc xây dựng và duy trì các BFF.

*   **GraphQL nguyên khối (Monolithic)**

    Nhiều nhóm chia sẻ một codebase cho GraphQL server được nhiều client dùng. Hoặc một nhóm duy nhất sở hữu GraphQL API mà nhiều nhóm client truy cập.

*   **GraphQL Federation**

    Hợp nhất nhiều graph thành một supergraph.

    GraphQL Federated Gateway lo việc định tuyến yêu cầu đến các subgraph service hạ nguồn, mỗi service phụ trách một phần cụ thể của schema GraphQL. Cách này giữ quyền sở hữu dữ liệu ở nhóm miền nghiệp vụ đồng thời tránh trùng lặp công sức.

Còn bạn thì sao: Bạn đã thấy hoặc dùng cách áp dụng GraphQL nào?
