---
title: 'Cách phát hiện lỗi node trong hệ thống phân tán'
description: 'Khám phá cơ chế heartbeat để phát hiện lỗi node trong hệ thống phân tán.'
image: "https://assets.bytebytego.com/diagrams/0370-top-6-heartbeat-detection-mechanisms.png"
createdAt: "2024-02-03"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - distributed systems
  - failure detection
---

![](https://assets.bytebytego.com/diagrams/0370-top-6-heartbeat-detection-mechanisms.png)

Cơ chế heartbeat rất quan trọng trong hệ thống phân tán để giám sát sức khoẻ và trạng thái của các thành phần. Dưới đây là một số cơ chế phát hiện heartbeat thường dùng trong hệ thống phân tán:

## Push-Based Heartbeat

Dạng heartbeat cơ bản nhất là tín hiệu định kỳ được gửi từ node này sang node khác hoặc đến dịch vụ giám sát. Nếu tín hiệu heartbeat ngừng đến trong khoảng thời gian chỉ định, hệ thống coi như node đã lỗi. Cách này đơn giản để triển khai, nhưng nghẽn mạng có thể dẫn đến báo động giả.

## Pull-Based Heartbeat

Thay vì các node chủ động gửi heartbeat, một monitor trung tâm có thể định kỳ "kéo" thông tin trạng thái từ các node. Cách này giảm lưu lượng mạng nhưng có thể tăng độ trễ phát hiện lỗi.

## Heartbeat kèm Health Check

Tín hiệu heartbeat kèm thông tin chẩn đoán về sức khoẻ node. Thông tin này có thể gồm mức dùng CPU, bộ nhớ hoặc các metric riêng của ứng dụng. Nó cung cấp thông tin chi tiết hơn về node, cho phép ra quyết định tinh tế hơn. Tuy nhiên, nó tăng độ phức tạp và khả năng tốn thêm băng thông mạng.

## Heartbeat kèm Timestamp

Heartbeat có timestamp giúp node hoặc dịch vụ nhận xác định không chỉ node còn sống hay không mà còn xem có độ trễ mạng ảnh hưởng đến giao tiếp không.

## Heartbeat kèm Acknowledgement

Trong mô hình này, bên nhận thông điệp heartbeat phải gửi lại xác nhận. Điều này đảm bảo không chỉ bên gửi còn sống mà đường mạng giữa bên gửi và bên nhận cũng hoạt động.

## Heartbeat kèm Quorum

Trong một số hệ thống phân tán, đặc biệt là những hệ thống dùng giao thức đồng thuận như Paxos hoặc Raft, khái niệm quorum (đa số node) được dùng. Heartbeat có thể dùng để thiết lập hoặc duy trì quorum, đảm bảo đủ số node hoạt động để hệ thống ra quyết định. Điều này làm phức tạp việc triển khai và quản lý thay đổi quorum khi node tham gia hoặc rời hệ thống.
