---
title: 'URL, URI, URN - Khác nhau thế nào?'
description: 'Hiểu sự khác biệt giữa URL, URI và URN với ví dụ rõ ràng.'
image: 'https://assets.bytebytego.com/diagrams/0401-url-uri-urn.png'
createdAt: '2024-02-21'
draft: false
categories:
  - api-web-development
tags:
  - Networking
  - Web
---

![](https://assets.bytebytego.com/diagrams/0401-url-uri-urn.png)

Sơ đồ trên so sánh URL, URI và URN.

*   **URI**

    URI là viết tắt của Uniform Resource Identifier. Nó định danh một tài nguyên logic hoặc vật lý trên web. URL và URN là các kiểu con của URI. URL định vị một tài nguyên, còn URN đặt tên cho một tài nguyên.

Một URI được cấu thành từ các phần sau:

```
scheme:[//authority]path[?query][#fragment]
```

*   **URL**

    URL là viết tắt của Uniform Resource Locator, khái niệm then chốt của HTTP. Nó là địa chỉ của một tài nguyên duy nhất trên web. Nó có thể được dùng với các giao thức khác như FTP và JDBC.
*   **URN**

    URN là viết tắt của Uniform Resource Name. Nó dùng scheme urn. URN không thể được dùng để định vị một tài nguyên. Một ví dụ đơn giản trong sơ đồ gồm một namespace và một chuỗi riêng của namespace đó.
