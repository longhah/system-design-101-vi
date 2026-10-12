---
title: 'Polling vs Webhooks'
description: 'Polling vs webhooks: so sánh chi tiết hai phương thức lấy dữ liệu.'
image: 'https://assets.bytebytego.com/diagrams/0057-pooling-vs-webhook.png'
createdAt: '2024-03-03'
draft: false
categories:
  - api-web-development
tags:
  - APIs
  - Webhooks
---

![](https://assets.bytebytego.com/diagrams/0057-pooling-vs-webhook.png)

## Polling

Polling là việc liên tục kiểm tra service hoặc endpoint bên ngoài theo những khoảng thời gian cố định để lấy thông tin đã cập nhật.

Nó giống như việc liên tục hỏi "Bạn có gì mới cho tôi không?" ngay cả khi có thể chẳng có cập nhật nào.

Cách tiếp cận này ngốn tài nguyên và kém hiệu quả.

Ngoài ra, bạn chỉ nhận được cập nhật khi bạn hỏi, do đó sẽ bỏ lỡ mọi thông tin thời gian thực.

Tuy nhiên, developer có nhiều quyền kiểm soát hơn về thời điểm và cách dữ liệu được lấy về.

## Webhooks

Webhooks giống như có sẵn một hệ thống thông báo tích hợp.

Bạn không liên tục hỏi thông tin.

Thay vào đó, bạn tạo một endpoint trong application server của mình và cung cấp nó như một callback cho service bên ngoài (chẳng hạn payment processor hoặc đơn vị vận chuyển).

Mỗi khi có điều gì đó đáng quan tâm xảy ra, service bên ngoài gọi endpoint đó và cung cấp thông tin.

Điều này khiến webhooks lý tưởng để xử lý các cập nhật thời gian thực vì dữ liệu được push đến ứng dụng của bạn ngay khi có sẵn.

Vậy khi nào dùng Polling hay Webhook?

Polling là lựa chọn vững chắc khi có một số hạn chế về hạ tầng khiến không thể dùng webhooks. Ngoài ra, với webhooks có rủi ro bỏ lỡ thông báo do vấn đề mạng, nên cần có cơ chế retry phù hợp.

Webhooks được khuyến nghị cho các ứng dụng cần phân phối dữ liệu tức thời. Webhooks cũng hiệu quả về mặt sử dụng tài nguyên, đặc biệt trong môi trường throughput cao.
