import fs from 'fs';
import path from 'path';
import bcrypt from 'bcrypt';
import { User } from '@/types/user';

// データディレクトリとユーザーファイルのパス定義
const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// ユーザー一覧をJSONファイルから読み込む
export function getUsers(): User[] {
  try {
    if (!fs.existsSync(USERS_FILE)) {
      // ファイルが存在しない場合はディレクトリごと作成して空配列を返す
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(USERS_FILE, '[]', 'utf-8');
      return [];
    }
    const data = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(data) as User[];
  } catch {
    return [];
  }
}

// ユーザー一覧をJSONファイルに保存する
export function saveUsers(users: User[]): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

// ユーザー名でユーザーを検索する
export function findUserByUsername(username: string): User | null {
  const users = getUsers();
  return users.find((u) => u.username === username) ?? null;
}

// 新規ユーザーを追加する（パスワードはbcryptでハッシュ化）
export async function addUser(username: string, password: string): Promise<User> {
  const users = getUsers();
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser: User = {
    username,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);
  return newUser;
}
