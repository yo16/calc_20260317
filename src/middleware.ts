import { NextRequest, NextResponse } from 'next/server';
import { verifyTokenEdge } from '@/lib/auth';

// 認証不要な公開パスの一覧
const publicPaths = ['/login', '/signup', '/api/auth/login', '/api/auth/signup'];

// 認証ミドルウェア: Edge Runtimeで動作し、JWTトークンの検証を行う
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value;

  // 公開パスの場合
  if (publicPaths.some(path => pathname.startsWith(path))) {
    // 認証済みで /login や /signup にアクセスした場合は / にリダイレクト
    if ((pathname === '/login' || pathname === '/signup') && token) {
      const payload = await verifyTokenEdge(token);
      if (payload) {
        return NextResponse.redirect(new URL('/', request.url));
      }
    }
    return NextResponse.next();
  }

  // APIパス（/api/auth/logout, /api/auth/me 等）はミドルウェアでは通す
  // 各route handler内で認証チェックを行う
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // 保護対象パス: トークンが無い場合はログインページにリダイレクト
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // トークンの検証を行い、無効な場合はログインページにリダイレクト
  const payload = await verifyTokenEdge(token);
  if (!payload) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

// ミドルウェアを適用するパスの設定
export const config = {
  matcher: ['/', '/login', '/signup', '/api/:path*'],
};
