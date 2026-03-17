# API設計書

## 1. API一覧

| メソッド | エンドポイント | 認証 | 説明 |
|----------|--------------|------|------|
| POST | `/api/auth/signup` | 不要 | 新規ユーザー登録 |
| POST | `/api/auth/login` | 不要 | ログイン |
| POST | `/api/auth/logout` | 必要 | ログアウト |
| GET | `/api/auth/me` | 必要 | ログインユーザー情報取得 |

## 2. エンドポイント詳細

### POST `/api/auth/signup`

新規ユーザーを登録する。

**リクエスト**
```json
{
  "username": "string (3文字以上)",
  "password": "string (6文字以上)"
}
```

**レスポンス（成功: 201）**
```json
{
  "message": "ユーザー登録が完了しました"
}
```

**レスポンス（エラー: 400）**
```json
{
  "error": "このユーザー名は既に使用されています"
}
```

**レスポンス（エラー: 400）**
```json
{
  "error": "ユーザー名は3文字以上で入力してください"
}
```

---

### POST `/api/auth/login`

ユーザー名とパスワードで認証し、JWTトークンをCookieにセットする。

**リクエスト**
```json
{
  "username": "string",
  "password": "string"
}
```

**レスポンス（成功: 200）**
```json
{
  "message": "ログインしました",
  "user": {
    "username": "string"
  }
}
```
- HttpOnly Cookie に JWT トークンをセット

**レスポンス（エラー: 401）**
```json
{
  "error": "ユーザー名またはパスワードが正しくありません"
}
```

---

### POST `/api/auth/logout`

Cookieからトークンを削除し、セッションを破棄する。

**レスポンス（成功: 200）**
```json
{
  "message": "ログアウトしました"
}
```

---

### GET `/api/auth/me`

現在ログイン中のユーザー情報を返す。認証状態の確認に使用。

**レスポンス（成功: 200）**
```json
{
  "user": {
    "username": "string"
  }
}
```

**レスポンス（エラー: 401）**
```json
{
  "error": "認証が必要です"
}
```

## 3. 認証方式

### JWT トークン

| 項目 | 値 |
|------|-----|
| アルゴリズム | HS256 |
| 有効期限 | 24時間 |
| 保存先 | HttpOnly Cookie |
| Cookie名 | `token` |
| Cookieオプション | `httpOnly: true`, `secure: false`（開発環境）, `sameSite: strict`, `path: /` |

### JWT ペイロード
```json
{
  "username": "string",
  "iat": "number (発行日時)",
  "exp": "number (有効期限)"
}
```

### JWT シークレット
- 環境変数 `JWT_SECRET` で管理
- `.env.local` に設定

## 4. データファイル

### `data/users.json`

```json
[
  {
    "username": "taro",
    "password": "$2b$10$xxxxx（bcryptハッシュ）",
    "createdAt": "2026-03-17T10:00:00.000Z"
  }
]
```

- 初期状態: 空配列 `[]`
- ファイルが存在しない場合は自動生成
