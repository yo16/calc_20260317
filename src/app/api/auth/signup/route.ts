import { NextRequest, NextResponse } from 'next/server';
import { findUserByUsername, addUser } from '@/lib/users';

// サインアップAPI: 新規ユーザーを登録する
export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    // 必須項目チェック
    if (!username || !password) {
      return NextResponse.json(
        { error: 'ユーザー名とパスワードを入力してください' },
        { status: 400 }
      );
    }

    // ユーザー名の文字数バリデーション
    if (username.length < 3) {
      return NextResponse.json(
        { error: 'ユーザー名は3文字以上で入力してください' },
        { status: 400 }
      );
    }

    // パスワードの文字数バリデーション
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'パスワードは6文字以上で入力してください' },
        { status: 400 }
      );
    }

    // ユーザー名の重複チェック
    const existingUser = findUserByUsername(username);

    if (existingUser) {
      return NextResponse.json(
        { error: 'このユーザー名は既に使用されています' },
        { status: 400 }
      );
    }

    // ユーザーを登録する
    await addUser(username, password);

    return NextResponse.json(
      { message: 'ユーザー登録が完了しました' },
      { status: 201 }
    );
  } catch {
    // JSONパースエラーなど、不正なリクエストへの対応
    return NextResponse.json(
      { error: 'リクエストが不正です' },
      { status: 400 }
    );
  }
}
