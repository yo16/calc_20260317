'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Calculator from '@/components/Calculator';

// ホームページ: 認証チェック後に電卓画面を表示する
export default function Home() {
  const router = useRouter();
  const [username, setUsername] = useState<string | null>(null);

  // 認証状態の確認: 未認証ならログイン画面へリダイレクト
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (!res.ok) {
          router.push('/login');
          return;
        }
        const data = await res.json();
        setUsername(data.user.username);
      } catch {
        router.push('/login');
      }
    };
    fetchUser();
  }, [router]);

  // 認証情報の取得が完了するまでは何も表示しない
  if (!username) {
    return null;
  }

  return (
    <>
      <Header username={username} />
      <main>
        <Calculator />
      </main>
    </>
  );
}
