'use client';

import styles from './ButtonGrid.module.css';

// ボタングリッドコンポーネントのプロパティ定義
interface ButtonGridProps {
  onNumber: (num: string) => void;
  onOperator: (op: string) => void;
  onEquals: () => void;
  onAllClear: () => void;
  onClear: () => void;
  onBackspace: () => void;
  onDecimal: () => void;
}

// 電卓のボタン配置を4列グリッドで描画するコンポーネント
export default function ButtonGrid({
  onNumber,
  onOperator,
  onEquals,
  onAllClear,
  onClear,
  onBackspace,
  onDecimal,
}: ButtonGridProps) {
  return (
    <div className={styles.grid}>
      {/* 1行目: 機能ボタン（CA, C, ←）と除算 */}
      <button className={styles.function} onClick={onAllClear}>CA</button>
      <button className={styles.function} onClick={onClear}>C</button>
      <button className={styles.function} onClick={onBackspace}>←</button>
      <button className={styles.operator} onClick={() => onOperator('÷')}>÷</button>

      {/* 2行目: 数字7-9と乗算 */}
      <button className={styles.number} onClick={() => onNumber('7')}>7</button>
      <button className={styles.number} onClick={() => onNumber('8')}>8</button>
      <button className={styles.number} onClick={() => onNumber('9')}>9</button>
      <button className={styles.operator} onClick={() => onOperator('×')}>×</button>

      {/* 3行目: 数字4-6と減算 */}
      <button className={styles.number} onClick={() => onNumber('4')}>4</button>
      <button className={styles.number} onClick={() => onNumber('5')}>5</button>
      <button className={styles.number} onClick={() => onNumber('6')}>6</button>
      <button className={styles.operator} onClick={() => onOperator('-')}>−</button>

      {/* 4行目: 数字1-3と加算 */}
      <button className={styles.number} onClick={() => onNumber('1')}>1</button>
      <button className={styles.number} onClick={() => onNumber('2')}>2</button>
      <button className={styles.number} onClick={() => onNumber('3')}>3</button>
      <button className={styles.operator} onClick={() => onOperator('+')}>+</button>

      {/* 5行目: 0（2列幅）、小数点、イコール */}
      <button className={`${styles.number} ${styles.zero}`} onClick={() => onNumber('0')}>0</button>
      <button className={styles.number} onClick={onDecimal}>.</button>
      <button className={styles.equals} onClick={onEquals}>=</button>
    </div>
  );
}
