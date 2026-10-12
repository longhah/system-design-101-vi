---
title: 'ChatGPT hoạt động thế nào?'
description: 'Bài viết này giải thích chi tiết cách ChatGPT hoạt động.'
image: 'https://assets.bytebytego.com/diagrams/0135-chat-gpt.jpeg'
createdAt: '2024-03-15'
draft: false
categories:
  - ai-machine-learning
tags:
  - ChatGPT
  - Machine Learning
---

![](https://assets.bytebytego.com/diagrams/0135-chat-gpt.jpeg)

Vì OpenAI chưa cung cấp đầy đủ chi tiết, một số phần trong sơ đồ có thể chưa chính xác.

Chúng tôi cố gắng giải thích cách nó hoạt động trong sơ đồ trên. Quá trình có thể chia thành hai phần.

## Huấn luyện

Để huấn luyện một mô hình ChatGPT, có hai giai đoạn:

- **Tiền huấn luyện (Pre-training):** Ở giai đoạn này, ta huấn luyện một mô hình GPT (transformer chỉ có decoder) trên một khối lượng lớn dữ liệu internet. Mục tiêu là huấn luyện một mô hình có thể dự đoán từ tiếp theo của một câu theo cách đúng ngữ pháp và có ý nghĩa ngữ nghĩa, tương tự dữ liệu internet. Sau giai đoạn tiền huấn luyện, mô hình có thể hoàn thành câu cho trước, nhưng chưa thể trả lời câu hỏi.

- **Tinh chỉnh (Fine-tuning):** Giai đoạn này gồm 3 bước, biến mô hình đã tiền huấn luyện thành mô hình ChatGPT hỏi đáp:
  - Thu thập dữ liệu huấn luyện (câu hỏi và câu trả lời), rồi tinh chỉnh mô hình đã tiền huấn luyện trên dữ liệu này. Mô hình nhận câu hỏi làm đầu vào và học cách sinh câu trả lời tương tự dữ liệu huấn luyện.
  - Thu thập thêm dữ liệu (câu hỏi, một số câu trả lời) và huấn luyện một reward model để xếp hạng các câu trả lời từ liên quan nhất đến ít liên quan nhất.
  - Dùng học tăng cường (tối ưu PPO) để tinh chỉnh mô hình sao cho câu trả lời của nó chính xác hơn.

## Trả lời một prompt

- Bước 1: Người dùng nhập câu hỏi đầy đủ, "Giải thích cách một thuật toán phân loại hoạt động".
- Bước 2: Câu hỏi được gửi đến thành phần kiểm duyệt nội dung. Thành phần này đảm bảo câu hỏi không vi phạm hướng dẫn an toàn và lọc bỏ các câu hỏi không phù hợp.
- Bước 3-4: Nếu đầu vào vượt qua kiểm duyệt nội dung, nó được gửi đến mô hình chatGPT. Nếu không vượt qua, nó đi thẳng đến bước sinh câu trả lời theo mẫu.
- Bước 5-6: Sau khi mô hình sinh câu trả lời, câu trả lời được kiểm duyệt nội dung.
- Bước 7: Nếu đầu vào vượt qua kiểm duyệt nội dung, nó được hiển thị cho người dùng. Nếu không, nó đi đến bước sinh câu trả lời theo mẫu và hiển thị một câu trả lời mẫu cho người dùng.
