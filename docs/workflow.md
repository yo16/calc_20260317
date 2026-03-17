# ワークフロー定義書

## 概要

電卓アプリの実装を18タスクに分解し、依存関係に基づく実行順序を定義する。
各タスクは1機能単位とし、coderエージェントが1回で実装・テスト可能な粒度とする。

## タスク一覧

| # | Beads ID | タイトル | Phase | 依存タスク |
|---|----------|---------|-------|-----------|
| 1 | `2fv` | Next.js プロジェクト初期化 | 1 | なし |
| 2 | `nkn` | ユーザーデータ管理ユーティリティ | 2 | #1 |
| 3 | `j51` | JWT認証ユーティリティ | 2 | #1 |
| 4 | `99p` | サインアップAPI | 3 | #2, #3 |
| 5 | `6wi` | ログインAPI | 3 | #2, #3 |
| 6 | `xlb` | ログアウトAPI | 3 | #3 |
| 7 | `a1g` | ユーザー情報取得API | 3 | #3 |
| 8 | `fru` | 認証ミドルウェア | 4 | #3 |
| 9 | `z74` | ルートレイアウト | 4 | #1 |
| 10 | `jjn` | ログインページ | 4 | #5, #9 |
| 11 | `3ed` | サインアップページ | 4 | #4, #9 |
| 12 | `er1` | 電卓コアロジック | 5 | #1 |
| 13 | `5g0` | 電卓状態管理フック | 5 | #12 |
| 14 | `cs6` | 電卓ディスプレイ | 6 | #1 |
| 15 | `d2n` | ボタングリッド | 6 | #1 |
| 16 | `ruz` | 計算履歴 | 6 | #1 |
| 17 | `v7q` | ヘッダー | 7 | #6, #9 |
| 18 | `jfg` | 電卓ページ組み立て | 7 | #7, #13, #14, #15, #16, #17 |

## Phase定義

### Phase 1: プロジェクト基盤
Next.jsプロジェクトの初期化。全タスクの起点。

**#1 Next.js プロジェクト初期化**
- `create-next-app` でApp Router + TypeScriptプロジェクトを生成
- 必要パッケージのインストール: `jsonwebtoken`, `bcrypt`, `jose`, 型定義
- `data/users.json` を空配列で初期化
- `.env.local` に `JWT_SECRET` を設定
- `.gitignore` に `data/users.json` を追加
- 対象: プロジェクトルート全体

### Phase 2: ライブラリ層
認証・データ管理の基盤ユーティリティ。Phase 1完了後、並行実行可能。

**#2 ユーザーデータ管理ユーティリティ (`src/lib/users.ts`)**
- `getUsers()`: users.json からユーザー一覧を読み込み
- `saveUsers()`: ユーザー一覧をファイルに書き込み
- `findUserByUsername()`: ユーザー名で検索
- `addUser()`: 新規ユーザー追加（bcryptハッシュ化、createdAt付与）
- ファイル未存在時は空配列を返す/自動生成
- User型定義 (`src/types/user.ts`)
- 対象: `src/lib/users.ts`, `src/types/user.ts`

**#3 JWT認証ユーティリティ (`src/lib/auth.ts`)**
- `generateToken()`: JWT生成（jsonwebtoken, HS256, 24時間有効）
- `verifyToken()`: JWT検証（jsonwebtoken, route.ts用）
- `verifyTokenEdge()`: JWT検証（jose, middleware.ts用 ※Edge Runtime対応）
- JWTペイロード型定義 (`src/types/auth.ts`)
- 対象: `src/lib/auth.ts`, `src/types/auth.ts`

### Phase 3: APIエンドポイント
認証系API 4本。Phase 2完了後に実行。#6, #7は#3のみに依存するため先行可能。

**#4 サインアップAPI (`/api/auth/signup`)**
- POST `/api/auth/signup` Route Handler
- バリデーション: ユーザー名3文字以上、パスワード6文字以上
- ユーザー名重複チェック
- 成功時: 201 + ユーザー登録
- 対象: `src/app/api/auth/signup/route.ts`

**#5 ログインAPI (`/api/auth/login`)**
- POST `/api/auth/login` Route Handler
- bcryptでパスワード照合
- 成功時: JWTをHttpOnly Cookieにセット（`token`, maxAge=86400）
- 対象: `src/app/api/auth/login/route.ts`

**#6 ログアウトAPI (`/api/auth/logout`)**
- POST `/api/auth/logout` Route Handler
- token Cookieを削除（maxAge=0）
- 対象: `src/app/api/auth/logout/route.ts`

**#7 ユーザー情報取得API (`/api/auth/me`)**
- GET `/api/auth/me` Route Handler
- Cookieからtoken取得 → JWT検証 → ユーザー情報返却
- 未認証時: 401エラー
- 対象: `src/app/api/auth/me/route.ts`

### Phase 4: 認証基盤・認証画面
ミドルウェア、レイアウト、ログイン/サインアップ画面。

**#8 認証ミドルウェア (`src/middleware.ts`)**
- 保護対象パス(`/`)へのアクセス時にJWT検証
- 未認証 → `/login` リダイレクト
- 認証済みで `/login`, `/signup` → `/` リダイレクト
- **jose ライブラリ使用**（Edge Runtime制約、jsonwebtoken禁止）
- 対象: `src/middleware.ts`

**#9 ルートレイアウト (`src/app/layout.tsx`)**
- `<html lang="ja">` 設定
- メタデータ: title "電卓アプリ"
- グローバルCSS（リセット、基本スタイル）
- 対象: `src/app/layout.tsx`, `src/app/globals.css`

**#10 ログインページ**
- LoginFormコンポーネント（Client Component）
- ユーザー名・パスワード入力 → POST `/api/auth/login`
- 認証失敗時エラー表示、成功時 `/` リダイレクト
- サインアップ画面へのリンク
- 対象: `src/components/LoginForm.tsx`, `src/app/login/page.tsx`, `src/components/AuthForm.module.css`

**#11 サインアップページ**
- SignupFormコンポーネント（Client Component）
- ユーザー名・パスワード・パスワード確認入力 → POST `/api/auth/signup`
- クライアント側バリデーション（文字数、パスワード一致）
- 登録成功時 `/login` リダイレクト
- 対象: `src/components/SignupForm.tsx`, `src/app/signup/page.tsx`

### Phase 5: 電卓コア
電卓ロジック。認証系と独立しているため、Phase 1完了後に並行実行可能。

**#12 電卓コアロジック (`src/lib/calculator.ts`)**
- `calculate(left, operator, right)`: 二項演算関数
- 対応演算子: `+`, `-`, `×`, `÷`
- ゼロ除算 → "ゼロ除算エラー" スロー
- Infinity/NaN → "計算エラー" スロー
- `eval()` 使用禁止
- 電卓方式（左から右、演算子優先順位なし）
- 対象: `src/lib/calculator.ts`, `src/types/calculator.ts`

**#13 電卓状態管理フック (`src/hooks/useCalculator.ts`)**
- `useCalculator` カスタムフック
- 状態: displayValue, formula, currentInput, operator, leftOperand, isResult, isError, history
- ハンドラ: handleNumber, handleDecimal, handleOperator, handleEquals, handleAllClear, handleClear, handleBackspace
- エラー状態では CA/C のみ有効
- 連続計算対応（結果 → 演算子 → 数字 → =）
- 履歴管理（{formula, result}[]、新しいものが先頭）
- 対象: `src/hooks/useCalculator.ts`

### Phase 6: 電卓UIコンポーネント
表示部品。Phase 1完了後に並行実行可能。

**#14 電卓ディスプレイ (`Display.tsx`)**
- 式表示エリア（上部、右寄せ）
- 結果表示エリア（下部、右寄せ、大きめフォント）
- Props: formula, displayValue
- 対象: `src/components/Display.tsx`, `src/components/Display.module.css`

**#15 ボタングリッド (`ButtonGrid.tsx`)**
- 4列×5行グリッド配置
- 行1: CA, C, ←, ÷ / 行2: 7, 8, 9, × / 行3: 4, 5, 6, − / 行4: 1, 2, 3, + / 行5: 0(2列幅), ., =
- ボタン種別ごとのスタイル（数字、演算子、機能キー、=キー）
- Props: onNumber, onOperator, onEquals, onAllClear, onClear, onBackspace, onDecimal
- 対象: `src/components/ButtonGrid.tsx`, `src/components/ButtonGrid.module.css`

**#16 計算履歴 (`History.tsx`)**
- 履歴リスト表示（降順、新しいものが上）
- 形式: "式 = 結果"
- 空の場合はヘッダーのみ表示
- Props: history
- 対象: `src/components/History.tsx`, `src/components/History.module.css`

### Phase 7: ページ組み立て
全コンポーネントを統合して最終画面を構成。

**#17 ヘッダー (`Header.tsx`)**
- アプリ名「電卓アプリ」表示
- ログイン中のユーザー名表示
- ログアウトボタン → POST `/api/auth/logout` → `/login` リダイレクト
- Props: username
- 対象: `src/components/Header.tsx`, `src/components/Header.module.css`

**#18 電卓ページ組み立て**
- Calculatorコンポーネント: useCalculator + Display + ButtonGrid + History を統合
- page.tsx: GET `/api/auth/me` でユーザー情報取得 → Header + Calculator を配置
- 対象: `src/components/Calculator.tsx`, `src/components/Calculator.module.css`, `src/app/page.tsx`

## 実行順序（トポロジカルソート）

依存関係を満たす実行順序。同一ステップ内のタスクは並行実行可能。

```
Step 1: #1  (プロジェクト初期化)
Step 2: #2, #3, #9, #12, #14, #15, #16  (並行可能)
Step 3: #4, #5, #6, #7, #8, #13  (並行可能)
Step 4: #10, #11, #17  (並行可能)
Step 5: #18  (最終組み立て)
```

## 依存関係グラフ

```
#1 プロジェクト初期化
├── #2 users.ts ──┬── #4 signup API ── #11 サインアップページ
│                 │
├── #3 auth.ts ───┼── #5 login API ─── #10 ログインページ
│                 ├── #6 logout API ── #17 ヘッダー
│                 ├── #7 me API ─────────────────── #18 電卓ページ
│                 └── #8 ミドルウェア
├── #9 レイアウト ─┬── #10 ログインページ
│                 ├── #11 サインアップページ
│                 └── #17 ヘッダー ─────────────── #18 電卓ページ
├── #12 計算ロジック ── #13 useCalculator ────── #18 電卓ページ
├── #14 Display ────────────────────────────── #18 電卓ページ
├── #15 ButtonGrid ─────────────────────────── #18 電卓ページ
└── #16 History ────────────────────────────── #18 電卓ページ
```

## 技術制約

- `middleware.ts` は Edge Runtime で実行 → `jose` ライブラリ使用（`jsonwebtoken` 禁止）
- `route.ts` は Node.js Runtime → `jsonwebtoken` 使用可
- 電卓ロジックで `eval()` は使用禁止
- 詳細: `.claude/knowledge/nextjs-edge-runtime.md`
