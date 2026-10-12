---
title: 'Chạy C, C++ hoặc Rust trên trình duyệt web'
description: 'Khám phá cách chạy code C, C++ và Rust trên trình duyệt web bằng WASM.'
image: "https://assets.bytebytego.com/diagrams/0406-how-wasm-work.jpeg"
createdAt: "2024-02-21"
draft: false
categories:
  - software-development
tags:
  - "WebAssembly"
  - "Performance"
---

![](https://assets.bytebytego.com/diagrams/0406-how-wasm-work.jpeg)

**Web assembly** (WASM) là gì? Vì sao nó lại thu hút nhiều sự chú ý đến vậy?

Sơ đồ cho thấy cách ta có thể chạy code C/C++/Rust gốc bên trong trình duyệt web với WASM.

Trước đây, ta chỉ có thể làm việc với Javascript trong trình duyệt web, và hiệu năng không thể so với code gốc như C/C++ vì nó là ngôn ngữ thông dịch.

Tuy nhiên, với WASM, ta có thể **tái sử dụng** những thư viện code gốc hiện có được phát triển bằng C/C++/Rust, v.v. để chạy trong trình duyệt web. Những ứng dụng web này có hiệu năng gần như gốc.

Ví dụ, ta có thể chạy thư viện **mã hóa/giải mã video** (viết bằng C++) trong trình duyệt web.

Điều này mở ra rất nhiều khả năng cho điện toán đám mây và **điện toán biên** (edge computing). Ta có thể chạy các ứng dụng serverless với ít tài nguyên hơn và thời gian khởi động tức thì.
