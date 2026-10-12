---
title: 'Caching và Hiệu năng'
description: 'Học cách cải thiện hiệu năng hệ thống bằng việc lưu đệm (cache) dữ liệu qua các hướng dẫn trực quan.'
image: 'https://github.com/ByteByteGoHq/system-design-101/raw/main/images/oAuth2.jpg'
icon: '/icons/order.png'
sort: 150
---

Caching là kỹ thuật lưu một bản sao của tài nguyên và trả lại bản sao đó khi có yêu cầu. Khi máy chủ web dựng một trang web, nó lưu kết quả dựng trang vào cache. Lần sau khi trang được yêu cầu, máy chủ trả về trang đã cache mà không cần dựng lại. Quy trình này giảm thời gian tạo trang và giảm tải cho máy chủ.
