'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './AuthForm.module.css';

export default function SignupForm() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // フォーム送信ハンドラ
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 必須項目チェック
    if (!username || !password || !confirmPassword) {
      setError('すべての項目を入力してください');
      return;
    }

    // ユーザー名の文字数チェック
    if (username.length < 3) {
      setError('ユーザー名は3文字以上で入力してください');
      return;
    }

    // パスワードの文字数チェック
    if (password.length < 6) {
      setError('パスワードは6文字以上で入力してください');
      return;
    }

    // パスワード一致チェック
    if (password !== confirmPassword) {
      setError('パスワードが一致しません');
      return;
    }

    // サインアップAPIの呼び出し
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || '登録に失敗しました');
        return;
      }

      // 登録成功時はログイン画面へ遷移
      router.push('/login');
    } catch {
      setError('通信エラーが発生しました');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>新規ユーザー登録</h1>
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
          {/* パスワード確認入力フィールド */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="confirmPassword">パスワード（確認）</label>
            <input
              id="confirmPassword"
              type="password"
              className={styles.input}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          {/* エラーメッセージ表示 */}
          {error && <p className={styles.error}>{error}</p>}
          {/* 登録ボタン */}
          <button type="submit" className={styles.button} disabled={isLoading}>
            {isLoading ? '登録中...' : '登録する'}
          </button>
        </form>
        {/* ログイン画面へのリンク */}
        <p className={styles.link}>
          すでにアカウントをお持ちの方は<Link href="/login">こちら</Link>
        </p>
      </div>
    </div>
  );
}
