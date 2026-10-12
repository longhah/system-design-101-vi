---
title: 'Thay đổi một dòng giúp giảm 99% thời gian clone tại Pinterest'
description: 'Một thay đổi chỉ một dòng giúp giảm 99% thời gian clone tại Pinterest.'
image: 'https://assets.bytebytego.com/diagrams/0302-pinterest-one-line-change.png'
createdAt: '2024-02-14'
draft: false
categories:
  - real-world-case-studies
tags:
  - DevOps
  - Git
---

![](https://assets.bytebytego.com/diagrams/0302-pinterest-one-line-change.png)

Dù nghe có vẻ sáo rỗng, nhưng những thay đổi nhỏ chắc chắn có thể tạo ra tác động lớn.

Đội Engineering Productivity tại Pinterest đã chứng kiến điều này tận mắt.

Họ thực hiện một thay đổi nhỏ trong pipeline build Jenkins của codebase monorepo có tên Pinboard.

Và nó đã giảm thời gian clone từ 40 phút xuống chỉ còn đáng kinh ngạc là 30 giây.

Để tham chiếu, Pinboard là monorepo lâu đời nhất và lớn nhất tại Pinterest. Một vài con số về nó:

*   **350K commit**
*   **Dung lượng 20 GB khi clone đầy đủ**
*   **60K lượt git pull mỗi ngày làm việc**

Clone monorepo có nhiều code và lịch sử rất tốn thời gian. Đây chính xác là điều đang xảy ra với Pinboard.

Pipeline build (viết bằng Groovy) bắt đầu bằng stage "Checkout", nơi repository được clone cho các bước build và test.

Các tuỳ chọn clone được đặt là shallow clone, không fetch tag và chỉ fetch 50 commit gần nhất.

Nhưng nó đã bỏ sót một mảnh tối ưu quan trọng.

Bước Checkout không dùng tuỳ chọn Git refspec.

Điều này nghĩa là Git thực chất đang fetch tất cả refspec cho mỗi lần build. Với monorepo Pinboard, nó có nghĩa là fetch hơn 2500 branch.

𝐕𝐚̣̂𝐲 - đ𝐚̂𝐮 𝐥𝐚̀ 𝐠𝐢𝐚̉𝐢 𝐩𝐡𝐚́𝐩?

Đội ngũ chỉ đơn giản thêm tuỳ chọn refspec và chỉ rõ ref mà họ quan tâm. Trong trường hợp này là branch "master".

Chỉ một thay đổi này đã cho phép Git clone chỉ xử lý một branch và giảm đáng kể tổng thời gian build của monorepo.
