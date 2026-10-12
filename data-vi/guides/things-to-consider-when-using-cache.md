---
title: 'Những điều cần cân nhắc khi dùng cache'
description: '5 điều hàng đầu cần cân nhắc khi dùng cache để xây dựng hệ thống trực tuyến nhanh.'
image: "https://assets.bytebytego.com/diagrams/0362-things-to-consider-when-using-cache.png"
createdAt: "2024-02-23"
draft: false
categories:
  - caching-performance
tags:
  - "Caching"
  - "Performance"
---

![](https://assets.bytebytego.com/diagrams/0362-things-to-consider-when-using-cache.png)

Caching là một trong những kỹ thuật đ𝐮̛𝐨̛̣𝐜 𝐝𝐮̀𝐧𝐠 𝐩𝐡𝐨̂̉ 𝐛𝐢𝐞̂́𝐧 𝐧𝐡𝐚̂́𝐭 khi xây dựng các hệ thống trực tuyến nhanh. Khi dùng cache, đây là 5 điều hàng đầu cần cân nhắc:

Phiên bản đầu tiên của cheatsheet được viết bởi tác giả khách mời [Love Sharma](https://twitter.com/Zonito87).

## Tình huống phù hợp

*   Giải pháp in-memory

*   Hệ thống đọc nhiều

*   Dữ liệu không được cập nhật thường xuyên

## Kỹ thuật caching

*   Cache aside

*   Write-through

*   Read-through

*   Write-around

*   Write-back

## Thuật toán loại bỏ cache

*   Least Recently Used (LRU)

*   Least Frequently Used (LFU)

*   First-in First-out (FIFO)

*   Random Replacement (RR)

## Chỉ số chính

*   Tỷ lệ cache hit (Cache Hit Ratio)

*   Độ trễ

*   Throughput

*   Tỷ lệ vô hiệu hoá (Invalidation Rate)

*   Mức sử dụng bộ nhớ

*   Mức sử dụng CPU

*   Mức sử dụng mạng

## Vấn đề khác

*   Hiệu ứng bầy đàn (thunder herd) khi khởi động nguội

*   Time-to-live (TTL)
