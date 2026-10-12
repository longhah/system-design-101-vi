---
title: 'Thiết kế hệ thống phân quyền'
description: 'Khám phá các thiết kế hệ thống phân quyền phổ biến: ACL, DAC, MAC, ABAC và RBAC.'
image: "https://assets.bytebytego.com/diagrams/0300-permission-systems.png"
createdAt: "2024-02-13"
draft: false
categories:
  - security
tags:
  - access control
  - rbac
---

![](https://assets.bytebytego.com/diagrams/0300-permission-systems.png)

Sơ đồ dưới đây liệt kê 5 cách phổ biến.

## 1. ACL (Access Control List)

ACL là danh sách các quy tắc chỉ định người dùng nào được cấp hoặc bị từ chối quyền truy cập vào một tài nguyên cụ thể.

*   Ưu điểm - Dễ hiểu.
*   Nhược điểm - dễ sai sót, chi phí bảo trì cao

## 2. DAC (Discretionary Access Control)

Dựa trên ACL. Nó cấp hoặc hạn chế quyền truy cập đối tượng thông qua chính sách truy cập do nhóm sở hữu đối tượng quyết định.

*   Ưu điểm - Đơn giản và linh hoạt. Hệ thống tệp Linux hỗ trợ DAC.
*   Nhược điểm - Kiểm soát quyền phân tán, nhóm sở hữu đối tượng có quá nhiều quyền lực.

## 3. MAC (Mandatory Access Control)

Cả chủ sở hữu tài nguyên và tài nguyên đều có nhãn phân loại. Các nhãn khác nhau được cấp quyền khác nhau.

*   Ưu điểm - chặt chẽ và rõ ràng.
*   Nhược điểm - không linh hoạt.

## 4. ABAC (Attribute-based access control)

Đánh giá quyền dựa trên thuộc tính của chủ sở hữu tài nguyên, hành động, tài nguyên và môi trường.

*   Ưu điểm - linh hoạt
*   Nhược điểm - quy tắc có thể phức tạp và khó triển khai. Ít được dùng phổ biến.

## 5. RBAC (Role-based Access Control)

Đánh giá quyền dựa trên vai trò

*   Ưu điểm - linh hoạt trong việc gán vai trò.
