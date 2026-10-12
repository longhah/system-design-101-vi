---
title: 'C++, Java, Python hoạt động thế nào?'
description: 'Tìm hiểu cách hoạt động bên trong của C++, Java và Python.'
image: "https://assets.bytebytego.com/diagrams/0003-how-python-works.png"
createdAt: "2024-03-02"
draft: false
categories:
  - software-development
tags:
  - "programming-languages"
  - "compilers"
---

![](https://assets.bytebytego.com/diagrams/0003-how-python-works.png)

Sơ đồ cho thấy cách biên dịch và thực thi hoạt động.

Ngôn ngữ biên dịch được trình biên dịch (compiler) dịch thành mã máy. Mã máy sau đó có thể được CPU thực thi trực tiếp. Ví dụ: C, C++, Go.

Ngôn ngữ bytecode như Java, trước hết biên dịch mã nguồn thành bytecode, rồi JVM thực thi chương trình. Đôi khi trình biên dịch JIT (Just-In-Time) biên dịch mã nguồn thành mã máy để tăng tốc thực thi. Ví dụ: Java, C#

Ngôn ngữ thông dịch không được biên dịch. Chúng được trình thông dịch (interpreter) thông dịch lúc chạy. Ví dụ: Python, Javascript, Ruby

Nhìn chung, ngôn ngữ biên dịch chạy nhanh hơn ngôn ngữ thông dịch.
