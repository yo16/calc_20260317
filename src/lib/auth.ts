import jwt from 'jsonwebtoken';
import { jwtVerify, SignJWT } from 'jose';
import { JwtPayload } from '@/types/auth';

// JWT_SECRET環境変数を取得する
const getSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET環境変数が設定されていません');
  }
  return secret;
};

// route.ts用（Node.js Runtime）: jsonwebtokenライブラリでJWTトークンを生成する
export function generateToken(username: string): string {
  return jwt.sign({ username }, getSecret(), {
    algorithm: 'HS256',
    expiresIn: '24h',
  });
}

// route.ts用（Node.js Runtime）: jsonwebtokenライブラリでJWTトークンを検証する
export function verifyToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.verify(token, getSecret(), {
      algorithms: ['HS256'],
    }) as JwtPayload;
    return decoded;
  } catch {
    return null;
  }
}

// middleware.ts用（Edge Runtime）: joseライブラリでJWTトークンを検証する
export async function verifyTokenEdge(token: string): Promise<JwtPayload | null> {
  try {
    const secret = new TextEncoder().encode(getSecret());
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ['HS256'],
    });
    return payload as unknown as JwtPayload;
  } catch {
    return null;
  }
}
