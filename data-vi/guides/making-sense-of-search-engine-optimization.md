---
title: 'Hiểu về tối ưu hóa công cụ tìm kiếm'
description: 'Hiểu cách công cụ tìm kiếm xếp hạng website và tối ưu website của bạn.'
image: "https://assets.bytebytego.com/diagrams/0326-seo.jpg"
createdAt: "2024-03-06"
draft: false
categories:
  - devtools-productivity
tags:
  - "SEO"
  - "Web Development"
---

![](https://assets.bytebytego.com/diagrams/0326-seo.jpg)

Bạn vừa phát triển một website mới. Cần làm gì để được xếp hạng ở vị trí đầu?

Chúng ta cần hiểu cách công cụ tìm kiếm xếp hạng website và tối ưu website của mình để thân thiện với công cụ tìm kiếm. Việc này gọi là SEO (Search Engine Optimization).

Một công cụ tìm kiếm hoạt động theo 3 giai đoạn:

*   Crawler đọc nội dung trang (mã HTML) và lần theo siêu liên kết để đọc thêm các trang web khác.

*   Bộ tiền xử lý cũng hoạt động theo 3 bước:

    *   Nó loại bỏ các thẻ HTML và các từ dừng ('Stop' words), tức những từ như 'a', 'an' hay 'the'. Nó cũng loại bỏ những nhiễu khác không liên quan tới nội dung trang web, ví dụ như phần tuyên bố miễn trừ trách nhiệm.

    *   Sau đó các từ khóa tạo thành những chỉ mục có cấu trúc, gọi là chỉ mục thuận (forward index) và chỉ mục nghịch (inverted index).

    *   Bộ tiền xử lý tính toán các mối quan hệ siêu liên kết, ví dụ một trang web có bao nhiêu siêu liên kết và có bao nhiêu siêu liên kết trỏ tới nó.

*   Khi người dùng nhập một từ khóa tìm kiếm, công cụ tìm kiếm dùng các chỉ mục và thuật toán xếp hạng để xếp hạng các trang web rồi trình bày kết quả tìm kiếm cho người dùng.

Làm sao để website của ta được xếp hạng cao hơn trong kết quả tìm kiếm? Sơ đồ dưới đây trình bày một số cách.

## Tối ưu cấu trúc website:

Ta cần giúp crawler thu thập website của mình dễ dàng hơn. Hãy loại bỏ những gì crawler không đọc được, bao gồm flash, frame và URL động. Làm cho hệ thống phân cấp website nông hơn, để các trang web ít xa trang chủ hơn.

URL phải ngắn gọn và mô tả rõ nội dung. Hãy cố gắng đưa từ khóa vào URL nữa. Dùng HTTPS cũng sẽ có ích. Nhưng đừng dùng dấu gạch dưới trong URL vì nó sẽ làm hỏng việc tách từ.

## Chọn từ khóa để tối ưu:

Từ khóa phải liên quan tới những gì website đang bán, và phải có giá trị kinh doanh. Ví dụ, một từ khóa được coi là có giá trị nếu nó được tìm kiếm phổ biến nhưng có ít kết quả tìm kiếm.

## Tối ưu trang web

Crawler thu thập nội dung HTML. Vì vậy tiêu đề và mô tả nên được tối ưu để chứa từ khóa và súc tích. Phần thân của trang web nên chứa các từ khóa liên quan.

Một khía cạnh khác là trải nghiệm người dùng. Vào tháng 5 năm 2020, Google công bố Core Web Vitals, chính thức xem trải nghiệm người dùng là một yếu tố quan trọng của thuật toán xếp hạng trang.

## Liên kết bên ngoài

Nếu website của ta được một website có thứ hạng cao tham chiếu tới, thứ hạng của website ta sẽ tăng lên. Vì vậy việc xây dựng liên kết bên ngoài một cách cẩn thận rất quan trọng. Đăng nội dung chất lượng cao trên website của bạn, hữu ích với người dùng khác, là một cách tốt để thu hút liên kết bên ngoài.
