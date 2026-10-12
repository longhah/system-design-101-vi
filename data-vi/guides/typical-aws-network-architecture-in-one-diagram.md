---
title: 'Kiến trúc mạng AWS điển hình'
description: 'Khám phá kiến trúc mạng AWS điển hình với các thành phần chính.'
image: "https://assets.bytebytego.com/diagrams/0123-typical-aws-network-architecture.png"
createdAt: "2024-02-15"
draft: false
categories:
  - cloud-distributed-systems
tags:
  - AWS Networking
  - Cloud Architecture
---

![No alternative text description for this image](https://assets.bytebytego.com/diagrams/0123-typical-aws-network-architecture.png)

Amazon Web Services (AWS) cung cấp một bộ dịch vụ mạng toàn diện được thiết kế để mang lại cho doanh nghiệp hạ tầng mạng an toàn, dễ mở rộng và có tính sẵn sàng cao. Các thành phần kiến trúc mạng của AWS cho phép kết nối liền mạch giữa internet, nhân viên làm việc từ xa, trung tâm dữ liệu doanh nghiệp và bên trong chính hệ sinh thái AWS.

## Các thành phần chính

*   **VPC (Virtual Private Cloud)**

    Trung tâm của các dịch vụ mạng AWS là Amazon VPC, cho phép người dùng tạo một vùng tách biệt về mặt logic trong AWS Cloud. Trong môi trường tách biệt này, người dùng có thể khởi chạy các tài nguyên AWS trong một mạng ảo do họ tự định nghĩa.

*   **AZ (Availability Zone)**

    AZ trong AWS là một hoặc nhiều trung tâm dữ liệu riêng biệt với nguồn điện, mạng và kết nối dự phòng trong một AWS Region.

Giờ hãy đi qua từng phương thức kết nối mạng:

## Kết nối mạng

### 1. Kết nối ra Internet - Internet Gateway (IGW)

IGW đóng vai trò cửa ra vào giữa VPC của bạn và internet, hỗ trợ giao tiếp hai chiều.

### 2. Nhân viên làm việc từ xa - Client VPN Endpoint

AWS cung cấp dịch vụ Client VPN cho phép nhân viên làm việc từ xa truy cập an toàn vào tài nguyên AWS hoặc mạng tại chỗ (on-premises) qua internet. Nó mang lại giải pháp VPN an toàn và dễ quản lý.

### 3. Kết nối trung tâm dữ liệu doanh nghiệp - Virtual Gateway (VGW)

VGW là bộ tập trung VPN ở phía Amazon của kết nối Site-to-Site VPN giữa mạng của bạn và VPC của bạn.

### 4. VPC Peering

VPC Peering cho phép bạn kết nối hai VPC, giúp định tuyến lưu lượng giữa chúng bằng địa chỉ IPv4 hoặc IPv6 riêng.

### 5. Transit Gateway

AWS Transit Gateway đóng vai trò trung tâm trung chuyển mạng, cho phép bạn kết nối nhiều VPC, VPN và tài khoản AWS với nhau.

### 6. VPC Endpoint (Gateway)

VPC Endpoint (loại Gateway) cho phép bạn kết nối riêng tư VPC của mình với các dịch vụ AWS được hỗ trợ và các dịch vụ VPC endpoint vận hành bởi PrivateLink mà không cần internet gateway hay VPN.

### 7. VPC Endpoint (Interface)

Interface VPC Endpoint (vận hành bởi AWS PrivateLink) cho phép kết nối riêng tư giữa VPC của bạn với các dịch vụ AWS được hỗ trợ, các VPC khác hoặc dịch vụ AWS Marketplace mà không cần IGW, VGW hay thiết bị NAT.

### 8. Kết nối SaaS qua Private Link

AWS PrivateLink cung cấp kết nối riêng tư giữa các VPC và dịch vụ được lưu trữ trên AWS hoặc tại chỗ, lý tưởng để truy cập ứng dụng SaaS một cách an toàn.
