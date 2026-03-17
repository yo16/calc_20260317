# Project Instructions

## Overview

Next.jsによるWeb電卓アプリケーション（JWT認証付き）。
詳細仕様は `docs/*.md` を参照すること。


## Bashコマンドの実行ルール

- `&&`, `;`, `|` 等で複数のコマンドをチェインして実行しないこと
- 理由: `settings.json` の `permissions.allow` パターンマッチはコマンド先頭にマッチするため、`cd ... && bd list` のようなチェインは許可パターンに合致せず、毎回ユーザーに許可を求めてしまう
- 複数のコマンドが必要な場合は、1つずつ個別に実行する
