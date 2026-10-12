---
title: 'Git hoạt động thế nào'
description: 'Tìm hiểu cách vận hành bên trong của Git và các nơi lưu trữ của nó.'
image: "https://assets.bytebytego.com/diagrams/0202-git-commands.png"
createdAt: "2024-03-14"
draft: false
categories:
  - devtools-productivity
tags:
  - "git"
  - "version control"
---

![](https://assets.bytebytego.com/diagrams/0202-git-commands.png)

Trước hết, cần xác định code của chúng ta được lưu ở đâu. Giả định phổ biến là chỉ có hai nơi – một trên server từ xa như Github và một trên máy cục bộ. Tuy nhiên, điều này không hoàn toàn chính xác. Git duy trì ba vùng lưu trữ cục bộ trên máy, nghĩa là code của ta có thể nằm ở bốn nơi:

*   Working directory: nơi ta sửa file

*   Staging area: nơi tạm giữ file cho lần commit tiếp theo

*   Local repository: chứa code đã được commit

*   Remote repository: server từ xa lưu code

Hầu hết các lệnh Git chủ yếu di chuyển file giữa bốn nơi này.
