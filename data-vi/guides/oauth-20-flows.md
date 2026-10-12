---
title: 'Các luồng OAuth 2.0'
description: 'Khám phá các luồng OAuth 2.0: Authorization Code, Client Credentials và nhiều luồng khác.'
image: "https://assets.bytebytego.com/diagrams/0112-oauth-flows.png"
createdAt: "2024-03-10"
draft: false
categories:
  - security
tags:
  - "OAuth 2.0"
  - "Authorization"
---

![](https://assets.bytebytego.com/diagrams/0112-oauth-flows.png)

## Luồng Authorization Code

Luồng OAuth phổ biến nhất. Sau khi người dùng xác thực, client nhận được authorization code và đổi nó lấy access token cùng refresh token.

## Luồng Client Credentials

Được thiết kế cho các ứng dụng single-page. Access token được trả trực tiếp về cho client mà không cần authorization code trung gian.

## Luồng Implicit Code

Được thiết kế cho các ứng dụng single-page. Access token được trả trực tiếp về cho client mà không cần authorization code trung gian.

## Luồng Resource Owner Password Grant

Cho phép người dùng cung cấp trực tiếp username và password cho client, client sau đó đổi chúng lấy access token.
