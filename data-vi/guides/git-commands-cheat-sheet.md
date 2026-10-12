---
title: 'Bảng tóm tắt lệnh Git'
description: 'Hướng dẫn tiện lợi về các lệnh Git thiết yếu cho lập trình viên.'
image: "https://assets.bytebytego.com/diagrams/0201-git-commands-cheat-sheet.png"
createdAt: "2024-02-25"
draft: false
categories:
  - devtools-productivity
tags:
  - Git
  - Version Control
---

![](https://assets.bytebytego.com/diagrams/0201-git-commands-cheat-sheet.png)

## Bắt đầu

*   **git init**: Khởi tạo một repository Git mới.

*   **git clone [url]**: Clone một repository từ URL từ xa.

## Thực hiện thay đổi

*   **git add [file]**: Thêm tệp vào vùng staging.

*   **git commit -m "[message]"**: Commit thay đổi kèm thông điệp mô tả.

*   **git status**: Hiển thị trạng thái của thư mục làm việc.

*   **git diff**: Hiển thị khác biệt giữa thư mục làm việc và vùng staging.

## Nhánh và hợp nhất

*   **git branch**: Liệt kê tất cả nhánh cục bộ.

*   **git branch [branch-name]**: Tạo nhánh mới.

*   **git checkout [branch-name]**: Chuyển sang nhánh chỉ định.

*   **git merge [branch-name]**: Hợp nhất nhánh chỉ định vào nhánh hiện tại.

*   **git branch -d [branch-name]**: Xoá nhánh chỉ định.

## Repository từ xa

*   **git remote add origin [url]**: Thêm repository từ xa.

*   **git push origin [branch-name]**: Đẩy thay đổi lên repository từ xa.

*   **git pull origin [branch-name]**: Kéo thay đổi từ repository từ xa.

*   **git fetch**: Lấy thay đổi từ repository từ xa mà không hợp nhất.

## Hoàn tác thay đổi

*   **git reset [file]**: Bỏ staging một tệp.

*   **git checkout -- [file]**: Huỷ thay đổi của một tệp.

*   **git revert [commit]**: Tạo commit mới hoàn tác thay đổi của commit được chỉ định.
