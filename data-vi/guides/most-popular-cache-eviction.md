---
title: 'Các chính sách loại bỏ cache'
description: 'Khám phá những chiến lược loại bỏ cache phổ biến và tác động của chúng lên hiệu năng.'
image: "https://assets.bytebytego.com/diagrams/0281-most-popular-cache-eviction.png"
createdAt: "2024-02-24"
draft: false
categories:
  - caching-performance
tags:
  - "Caching"
  - "Algorithms"
---

![](https://assets.bytebytego.com/diagrams/0281-most-popular-cache-eviction.png)

Những chiến lược loại bỏ cache (cache eviction) phổ biến nhất là gì? Và chúng hoạt động ra sao?

Cache có thể giúp tăng hiệu năng ứng dụng của bạn bằng cách lưu dữ liệu trong bộ nhớ để truy cập nhanh hơn.

Nhưng khi cache đầy, bạn cần loại bỏ một số dữ liệu để có chỗ cho dữ liệu mới.

Đây là lúc các chiến lược loại bỏ cache phát huy tác dụng.

Chiến lược bạn chọn có thể ảnh hưởng đáng kể tới hiệu năng, mức dùng bộ nhớ và tỷ lệ hit của hệ thống. Dưới đây là năm chiến lược phổ biến để bạn cân nhắc:

## Time-to-Live (TTL)

Các item bị loại bỏ sau một khoảng thời gian định trước, bất kể mẫu truy cập ra sao. Cách này dễ triển khai nhưng có thể loại bỏ quá sớm những dữ liệu dùng thường xuyên. TTL phù hợp với dữ liệu chỉ có giá trị trong một khoảng thời gian nhất định như thông tin session. Nó cũng được dùng như một chiến lược dự phòng mặc định.

## Ít được dùng gần đây nhất (LRU)

Loại bỏ những item ít được truy cập gần đây nhất trước. Chiến lược này hiệu quả khi mẫu truy cập thể hiện tính cục bộ theo thời gian, tức là những item vừa được truy cập có khả năng sớm được truy cập lại.

## Ít được dùng nhất (LFU)

Loại bỏ những item ít được truy cập nhất trước. Phù hợp khi một số item được truy cập thường xuyên hơn những item khác và bạn chỉ muốn giữ những item phổ biến nhất trong cache. Tuy nhiên, bạn cũng cần một cơ chế để duy trì số lần một item được truy cập.

## Được dùng gần đây nhất (MRU)

Loại bỏ những item được truy cập gần đây nhất trước. Nghe có vẻ ngược trực giác nhưng hữu ích trong những tình huống cụ thể như cache đệm của hệ điều hành, nơi những item vừa bị loại bỏ khó có khả năng sớm được cần lại. Cũng hữu ích trong các yêu cầu về streaming hoặc xử lý theo lô.

## LRU phân đoạn (SLRU)

Chia cache thành phân đoạn thử việc (probationary) và phân đoạn bảo vệ (protected), áp dụng LRU riêng cho từng phần. Những item mới thêm vào sẽ vào phân đoạn thử việc, và những item được truy cập thường xuyên được thăng lên phân đoạn bảo vệ, tránh bị loại bỏ quá sớm.

Chiến lược cache tốt nhất phụ thuộc vào bối cảnh yêu cầu và ràng buộc của hệ thống bạn. Nhưng hiểu biết rộng về chúng có thể giúp bạn đưa ra lựa chọn đúng.

Đến lượt bạn: bạn đã từng dùng chiến lược loại bỏ cache nào khác chưa?
