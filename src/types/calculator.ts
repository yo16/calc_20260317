// 演算子の型定義
export type Operator = '+' | '-' | '×' | '÷';

// 計算履歴エントリの型定義
export interface HistoryEntry {
  formula: string;
  result: string;
}
