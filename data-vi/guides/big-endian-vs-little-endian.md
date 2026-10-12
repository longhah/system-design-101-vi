---
title: 'Big Endian và Little Endian'
description: 'Khám phá thứ tự byte big endian và little endian trong kiến trúc máy tính.'
image: "https://assets.bytebytego.com/diagrams/0084-big-endian-vs-little-endian.png"
createdAt: "2024-02-26"
draft: false
categories:
  - software-development
tags:
  - "Computer Architecture"
  - "Data Representation"
---

![](https://assets.bytebytego.com/diagrams/0084-big-endian-vs-little-endian.png)

Các kiến trúc vi xử lý thường dùng hai phương pháp khác nhau để lưu từng byte trong bộ nhớ. Sự khác biệt này gọi là "thứ tự byte" hay "endian".

## Little Endian

Bộ xử lý Intel x86 lưu số nguyên hai byte với byte có trọng số thấp nhất trước, sau đó đến byte có trọng số cao nhất. Đây gọi là thứ tự byte little-endian.

## Big Endian

Ở thứ tự byte big endian, byte có trọng số cao nhất được lưu ở địa chỉ bộ nhớ thấp nhất, và byte có trọng số thấp nhất ở địa chỉ cao nhất. Các kiến trúc PowerPC đời cũ và Motorola 68k thường dùng big endian. Trong truyền thông mạng và lưu trữ tệp, ta cũng dùng big endian.

Thứ tự byte trở nên quan trọng khi dữ liệu được truyền giữa các hệ thống hoặc được xử lý bởi các hệ thống có endianness khác nhau. Cần xử lý đúng thứ tự byte để diễn giải dữ liệu nhất quán giữa các hệ thống đa dạng.
