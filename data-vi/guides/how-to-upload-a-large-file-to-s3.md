---
title: 'Cách upload file lớn lên S3'
description: 'Tối ưu hiệu năng khi upload file lớn lên dịch vụ lưu trữ đối tượng như S3.'
image: "https://assets.bytebytego.com/diagrams/0284-multipart-upload.png"
createdAt: "2024-01-30"
draft: false
categories:
  - database-and-storage
tags:
  - "S3"
  - "Object Storage"
---

![](https://assets.bytebytego.com/diagrams/0284-multipart-upload.png)

Làm thế nào để tối ưu hiệu năng khi ta **upload file lớn** lên dịch vụ lưu trữ đối tượng như S3?

Trước khi trả lời câu hỏi này, hãy xem tại sao ta cần tối ưu quá trình đó. Một số file có thể lớn tới vài GB. Có thể upload trực tiếp một đối tượng lớn như vậy, nhưng sẽ mất rất nhiều thời gian. Nếu kết nối mạng đứt giữa chừng, ta phải làm lại từ đầu. Giải pháp tốt hơn là chia đối tượng lớn thành nhiều phần nhỏ và upload chúng độc lập. Sau khi tất cả các phần được upload xong, hệ thống lưu trữ đối tượng sẽ ghép đối tượng lại từ các phần đó. Quá trình này gọi là **multipart upload**.

Sơ đồ trên minh họa cách multipart upload hoạt động:

1.  Client gọi dịch vụ lưu trữ đối tượng để khởi tạo một phiên multipart upload.

2.  Hệ thống lưu trữ trả về một uploadID, định danh duy nhất cho phiên upload đó.

3.  Client chia file lớn thành các đối tượng nhỏ và bắt đầu upload. Giả sử kích thước file là 1,6GB và client chia thành 8 phần, mỗi phần 200 MB. Client upload phần đầu tiên lên hệ thống lưu trữ kèm uploadID nhận được ở bước 2.

4.  Khi một phần được upload xong, hệ thống lưu trữ trả về một ETag, thực chất là giá trị checksum md5 của phần đó. ETag được dùng để kiểm tra các phiên multipart upload.

5.  Sau khi tất cả các phần được upload, client gửi request hoàn tất multipart upload, bao gồm uploadID, số thứ tự các phần và các ETag.

6.  Hệ thống lưu trữ ghép đối tượng lại từ các phần dựa trên số thứ tự phần. Vì đối tượng thực sự lớn, quá trình này có thể mất vài phút. Sau khi ghép xong, nó trả về thông báo thành công cho client.
