'use client';

import { useRouter } from 'next/navigation';
import styles from './Header.module.css';

interface HeaderProps {
  username: string;
}

// ヘッダーコンポーネント: アプリ名、ユーザー名表示、ログアウトボタンを含む
export default function Header({ username }: HeaderProps) {
  const router = useRouter();

  // ログアウト処理: APIを呼び出してからログイン画面へ遷移
  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>電卓アプリ</h1>
      <div className={styles.userInfo}>
        <span className={styles.username}>{username}</span>
        <button className={styles.logoutButton} onClick={handleLogout}>
          ログアウト
        </button>
      </div>
    </header>
  );
}
