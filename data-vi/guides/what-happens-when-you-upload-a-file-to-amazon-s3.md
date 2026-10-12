---
title: 'Điều gì xảy ra khi bạn upload file lên Amazon S3?'
description: 'Khám phá chi tiết quá trình upload file lên Amazon S3.'
image: "https://assets.bytebytego.com/diagrams/0169-design-s3.jpg"
createdAt: "2024-03-13"
draft: false
categories:
  - how-it-works
tags:
  - "Amazon S3"
  - "Cloud Storage"
---

![](https://assets.bytebytego.com/diagrams/0169-design-s3.jpg)

Trước khi đi vào thiết kế, hãy định nghĩa một vài thuật ngữ.

**Bucket**. Vùng chứa logic cho các object. Tên bucket là duy nhất trên toàn cầu. Để upload dữ liệu lên S3, trước tiên chúng ta phải tạo một bucket.

**Object**. Object là một mẩu dữ liệu riêng lẻ chúng ta lưu trong bucket. Nó gồm dữ liệu object (còn gọi là payload) và metadata. Dữ liệu object có thể là bất kỳ chuỗi byte nào chúng ta muốn lưu. Metadata là tập các cặp tên - giá trị mô tả object.

Một S3 object gồm (Hình 1):

*   Metadata. Có thể thay đổi và chứa các thuộc tính như ID, tên bucket, tên object, v.v.
*   Dữ liệu object. Bất biến và chứa dữ liệu thực tế.

Trong S3, một object nằm trong một bucket. Đường dẫn trông như sau: /bucket-to-share/script.txt. Bucket chỉ có metadata. Object có metadata và dữ liệu thực tế.

Sơ đồ dưới đây (Hình 2) minh hoạ cách upload file hoạt động. Trong ví dụ này, chúng ta tạo bucket tên "bucket-to-share" rồi upload file tên "script.txt" vào bucket đó.

1.  Client gửi HTTP PUT request để tạo bucket tên "bucket-to-share". Yêu cầu được chuyển tiếp đến API service.

2.  API service gọi Identity and Access Management (IAM) để đảm bảo người dùng được uỷ quyền và có quyền WRITE.

3.  API service gọi metadata store để tạo một bản ghi chứa thông tin bucket trong cơ sở dữ liệu metadata. Khi bản ghi được tạo, thông báo thành công được trả về cho client.

4.  Sau khi bucket được tạo, client gửi HTTP PUT request để tạo object tên "script.txt".

5.  API service xác minh danh tính người dùng và đảm bảo người dùng có quyền WRITE trên bucket.

6.  Khi kiểm tra thành công, API service gửi dữ liệu object trong payload của HTTP PUT đến data store. Data store lưu payload thành một object và trả về UUID của object.

7.  API service gọi metadata store để tạo bản ghi mới trong cơ sở dữ liệu metadata. Bản ghi chứa metadata quan trọng như object\_id (UUID), bucket\_id (object thuộc bucket nào), object\_name, v.v.
