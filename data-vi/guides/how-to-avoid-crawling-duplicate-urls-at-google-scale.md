---
title: 'Làm sao tránh crawl các URL trùng lặp ở quy mô của Google?'
description: 'Tìm hiểu cách tránh crawl các URL trùng lặp ở quy mô của Google.'
image: "https://assets.bytebytego.com/diagrams/0089-bloomfilter.png"
createdAt: "2024-02-27"
draft: false
categories:
  - software-development
tags:
  - "Bloom Filter"
  - "Web Crawling"
---

![](https://assets.bytebytego.com/diagrams/0089-bloomfilter.png)

Phương án 1: Dùng cấu trúc dữ liệu Set để kiểm tra URL đã tồn tại hay chưa. Set nhanh, nhưng không tiết kiệm không gian.

Phương án 2: Lưu URL trong một database và kiểm tra xem URL mới có trong database không. Cách này có thể chạy được nhưng tải lên database sẽ rất cao.

### Phương án 3: Bloom Filter

Phương án này được ưu tiên. Bloom filter được Burton Howard Bloom đề xuất năm 1970. Đây là cấu trúc dữ liệu xác suất dùng để kiểm tra một phần tử có thuộc một tập hợp hay không.

*   false: phần tử chắc chắn không thuộc tập hợp.
*   true: phần tử có thể thuộc tập hợp.

Có thể có kết quả dương tính giả, nhưng không thể có âm tính giả.

Sơ đồ dưới đây minh hoạ cách Bloom filter hoạt động. Cấu trúc dữ liệu cơ bản của Bloom filter là Bit Vector. Mỗi bit đại diện cho một giá trị đã băm.

### Bước 1

Để thêm một phần tử vào bloom filter, ta đưa nó qua 3 hàm băm khác nhau (A, B và C) rồi bật các bit tại vị trí kết quả. Lưu ý rằng cả "[www.myweb1.com](http://www.myweb1.com/)" và "[www.myweb2.com](http://www.myweb2.com/)" đều đánh dấu cùng một bit bằng 1 tại chỉ số 5. Dương tính giả có thể xảy ra vì một bit có thể bị đặt bởi phần tử khác.

### Bước 2

Khi kiểm tra sự tồn tại của một chuỗi URL, các hàm băm A, B và C tương tự được áp dụng cho chuỗi URL đó. Nếu cả ba bit đều là 1, thì URL có thể tồn tại trong tập dữ liệu; nếu bất kỳ bit nào là 0, thì URL chắc chắn không tồn tại trong tập dữ liệu.

Việc chọn hàm băm rất quan trọng. Chúng phải phân bố đều và nhanh. Ví dụ, RedisBloom và Apache Spark dùng murmur, còn InfluxDB dùng xxhash.
