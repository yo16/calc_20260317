import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

// ユーザー情報取得: Cookieに含まれるJWTトークンを検証し、ユーザー情報を返す
export async function GET(request: NextRequest) {
  // CookieからJWTトークンを取得する
  const token = request.cookies.get('token')?.value;

  if (!token) {
    return NextResponse.json(
      { error: '認証が必要です' },
      { status: 401 }
    );
  }

  // トークンを検証してペイロードを取得する
  const payload = verifyToken(token);

  if (!payload) {
    return NextResponse.json(
      { error: '認証が必要です' },
      { status: 401 }
    );
  }

  // ユーザー情報を返す
  return NextResponse.json({
    user: { username: payload.username },
  });
}
