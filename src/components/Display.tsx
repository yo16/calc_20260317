import styles from './Display.module.css';

// ディスプレイコンポーネントのProps定義
interface DisplayProps {
  formula: string;
  displayValue: string;
}

// 電卓ディスプレイコンポーネント
// 式表示エリアと結果表示エリアを右寄せで表示する
export default function Display({ formula, displayValue }: DisplayProps) {
  return (
    <div className={styles.display}>
      {/* 式表示エリア: 入力中の計算式を表示 */}
      <div className={styles.formula}>{formula}</div>
      {/* 結果表示エリア: 計算結果を大きめフォントで表示 */}
      <div className={styles.value}>{displayValue}</div>
    </div>
  );
}
