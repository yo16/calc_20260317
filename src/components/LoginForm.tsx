'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './AuthForm.module.css';

export default function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // フォーム送信ハンドラ: ログインAPIを呼び出し、成功時はトップページへ遷移
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 未入力バリデーション
    if (!username || !password) {
      setError('ユーザー名とパスワードを入力してください');
      return;
    }

    setIsLoading(true);
    try {
      // ログインAPIへPOSTリクエスト
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      // APIエラー時はエラーメッセージを表示
      if (!res.ok) {
        setError(data.error || 'ログインに失敗しました');
        return;
      }

      // ログイン成功時はトップページへリダイレクト
      router.push('/');
    } catch {
      setError('通信エラーが発生しました');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>電卓アプリ</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          {/* ユーザー名入力フィールド */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="username">ユーザー名</label>
            <input
              id="username"
              type="text"
              className={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          {/* パスワード入力フィールド */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">パスワード</label>
            <input
              id="password"
              type="password"
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {/* エラーメッセージ表示エリア */}
          {error && <p className={styles.error}>{error}</p>}
          {/* ログインボタン（通信中は無効化） */}
          <button type="submit" className={styles.button} disabled={isLoading}>
            {isLoading ? 'ログイン中...' : 'ログイン'}
          </button>
        </form>
        {/* サインアップ画面へのリンク */}
        <p className={styles.link}>
          アカウントをお持ちでない方は<Link href="/signup">こちら</Link>
        </p>
      </div>
    </div>
  );
}
