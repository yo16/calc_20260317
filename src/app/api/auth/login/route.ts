import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { findUserByUsername } from '@/lib/users';
import { generateToken } from '@/lib/auth';

// ログインAPI: ユーザー名とパスワードで認証し、JWTトークンをCookieにセットする
export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    // 入力値のバリデーション
    if (!username || !password) {
      return NextResponse.json(
        { error: 'ユーザー名とパスワードを入力してください' },
        { status: 400 }
      );
    }

    // ユーザーの存在確認
    const user = findUserByUsername(username);

    if (!user) {
      return NextResponse.json(
        { error: 'ユーザー名またはパスワードが正しくありません' },
        { status: 401 }
      );
    }

    // パスワードの照合（bcryptによるハッシュ比較）
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'ユーザー名またはパスワードが正しくありません' },
        { status: 401 }
      );
    }

    // JWTトークンを生成する
    const token = generateToken(username);

    // レスポンスを作成し、HttpOnly Cookieにトークンをセットする
    const response = NextResponse.json({
      message: 'ログインしました',
      user: { username },
    });

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
      path: '/',
      maxAge: 86400,
    });

    return response;
  } catch {
    // JSONパースエラー等の不正なリクエストを処理する
    return NextResponse.json(
      { error: 'リクエストが不正です' },
      { status: 400 }
    );
  }
}
