'use client';

import { useCalculator } from '@/hooks/useCalculator';
import Display from './Display';
import ButtonGrid from './ButtonGrid';
import History from './History';
import styles from './Calculator.module.css';

// 電卓メインコンポーネント: ディスプレイ、ボタングリッド、履歴を組み合わせて表示する
export default function Calculator() {
  const {
    displayValue,
    formula,
    history,
    handleNumber,
    handleDecimal,
    handleOperator,
    handleEquals,
    handleAllClear,
    handleClear,
    handleBackspace,
  } = useCalculator();

  return (
    <div className={styles.calculator}>
      {/* ディスプレイ: 式と計算結果の表示 */}
      <Display formula={formula} displayValue={displayValue} />
      {/* ボタングリッド: 数字・演算子・機能ボタン */}
      <ButtonGrid
        onNumber={handleNumber}
        onOperator={handleOperator}
        onEquals={handleEquals}
        onAllClear={handleAllClear}
        onClear={handleClear}
        onBackspace={handleBackspace}
        onDecimal={handleDecimal}
      />
      {/* 計算履歴 */}
      <History history={history} />
    </div>
  );
}
