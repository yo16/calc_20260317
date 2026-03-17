import { Operator } from '@/types/calculator';

// 二項演算を実行する
export function calculate(left: number, operator: Operator, right: number): number {
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '×':
      return left * right;
    case '÷':
      if (right === 0) {
        throw new Error('ゼロ除算エラー');
      }
      return left / right;
    default:
      throw new Error('計算エラー');
  }
}

// 計算結果が有効な数値であるかを検証する
export function validateResult(result: number): number {
  if (!isFinite(result) || isNaN(result)) {
    throw new Error('計算エラー');
  }
  return result;
}

// 計算結果を表示用の文字列にフォーマットする
export function formatResult(result: number): string {
  return String(result);
}
