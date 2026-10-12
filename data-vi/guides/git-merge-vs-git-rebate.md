---
title: 'Git Merge và Git Rebase'
description: 'Hiểu sự khác biệt giữa lệnh Git merge và Git rebase.'
image: "https://assets.bytebytego.com/diagrams/0203-git-merge-git-rebase.jpg"
createdAt: "2024-02-28"
draft: false
categories:
  - devtools-productivity
tags:
  - Git
  - Version Control
---

![](https://assets.bytebytego.com/diagrams/0203-git-merge-git-rebase.jpg)

Khác nhau thế nào?

Khi 𝐦𝐞𝐫𝐠𝐞 𝐭𝐡𝐚𝐲 đ𝐨̂̉𝐢 từ nhánh Git này sang nhánh khác, ta có thể dùng 'git merge' hoặc 'git rebase'. Sơ đồ dưới đây cho thấy cách hai lệnh hoạt động.

## Git Merge

Lệnh này tạo commit mới G' trên nhánh main. G' liên kết lịch sử của cả nhánh main và nhánh feature.

Git merge là 𝐤𝐡𝐨̂𝐧𝐠 𝐡𝐮̉𝐲 𝐡𝐨𝐚̣𝐢. Cả nhánh main lẫn feature đều không bị thay đổi.

## Git Rebase

Git rebase dời lịch sử nhánh feature lên đầu nhánh main. Nó tạo các commit mới E', F' và G' cho từng commit trong nhánh feature.

Lợi ích của rebase là có 𝐥𝐢̣𝐜𝐡 𝐬𝐮̛̉ 𝐜𝐨𝐦𝐦𝐢𝐭 𝐭𝐮𝐲𝐞̂́𝐧 𝐭𝐢́𝐧𝐡.

Rebase có thể nguy hiểm nếu không tuân theo "quy tắc vàng của git rebase".

## Quy tắc vàng của Git Rebase

Đừng bao giờ dùng nó trên các nhánh công khai!
