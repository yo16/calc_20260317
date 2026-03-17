# 技術スタック・ディレクトリ構成

## 1. 技術スタック

| カテゴリ | 技術 | 用途 |
|----------|------|------|
| フレームワーク | Next.js (App Router) | フルスタックWebアプリケーション |
| 言語 | TypeScript | 型安全な開発 |
| スタイリング | CSS Modules | コンポーネントスコープのCSS |
| 認証トークン | jsonwebtoken | JWT生成・検証 |
| パスワード | bcrypt | パスワードハッシュ化 |
| データ保存 | JSON ファイル (fs) | ユーザー情報の永続化 |

## 2. ディレクトリ構成

```
calc_20260317/
├── docs/                          # 仕様書
│   ├── 01_requirements.md
│   ├── 02_screen_design.md
│   ├── 03_api_design.md
│   ├── 04_calculator_spec.md
│   └── 05_tech_stack.md
├── data/                          # データファイル
│   └── users.json                 # ユーザー情報
├── src/
│   ├── app/
│   │   ├── layout.tsx             # ルートレイアウト
│   │   ├── page.tsx               # 電卓画面（/）
│   │   ├── login/
│   │   │   └── page.tsx           # ログイン画面
│   │   ├── signup/
│   │   │   └── page.tsx           # サインアップ画面
│   │   └── api/
│   │       └── auth/
│   │           ├── signup/
│   │           │   └── route.ts   # サインアップAPI
│   │           ├── login/
│   │           │   └── route.ts   # ログインAPI
│   │           ├── logout/
│   │           │   └── route.ts   # ログアウトAPI
│   │           └── me/
│   │               └── route.ts   # ユーザー情報取得API
│   ├── components/
│   │   ├── Calculator.tsx         # 電卓コンポーネント
│   │   ├── Calculator.module.css
│   │   ├── Display.tsx            # 表示エリアコンポーネント
│   │   ├── ButtonGrid.tsx         # ボタングリッドコンポーネント
│   │   ├── History.tsx            # 計算履歴コンポーネント
│   │   ├── History.module.css
│   │   ├── Header.tsx             # ヘッダーコンポーネント
│   │   ├── Header.module.css
│   │   ├── LoginForm.tsx          # ログインフォーム
│   │   ├── SignupForm.tsx         # サインアップフォーム
│   │   └── AuthForm.module.css    # 認証フォーム共通スタイル
│   ├── lib/
│   │   ├── auth.ts                # JWT生成・検証ユーティリティ
│   │   └── users.ts               # ユーザーデータ読み書き
│   └── middleware.ts              # 認証ミドルウェア
├── .env.local                     # 環境変数（JWT_SECRET）
├── .gitignore
├── package.json
├── tsconfig.json
└── next.config.js
```

## 3. 環境変数

### `.env.local`
```
JWT_SECRET=ランダムな文字列
```

## 4. `.gitignore` 追加項目

```
# データファイル
data/users.json
```

- `data/users.json` にはパスワードハッシュが含まれるため、Git管理対象外とする
