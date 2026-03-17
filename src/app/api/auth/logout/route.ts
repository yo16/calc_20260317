import { NextResponse } from 'next/server';

// ログアウト処理: Cookieからトークンを削除してセッションを破棄する
export async function POST() {
  const response = NextResponse.json({ message: 'ログアウトしました' });

  // tokenクッキーをmaxAge: 0で上書きすることで即時削除する
  response.cookies.set('token', '', {
    httpOnly: true,
    secure: false,
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });

  return response;
}
