import styles from './History.module.css';

// 計算履歴の1エントリの型定義
interface HistoryEntry {
  formula: string;
  result: string;
}

// Historyコンポーネントのprops型定義
interface HistoryProps {
  history: HistoryEntry[];
}

// 計算履歴を表示するコンポーネント
// 履歴がない場合はメッセージを表示し、ある場合はリスト形式で「式 = 結果」を表示する
export default function History({ history }: HistoryProps) {
  return (
    <div className={styles.history}>
      <h2 className={styles.title}>計算履歴</h2>
      {history.length === 0 ? (
        <p className={styles.empty}>履歴はありません</p>
      ) : (
        <ul className={styles.list}>
          {history.map((entry, index) => (
            <li key={index} className={styles.item}>
              {entry.formula} = {entry.result}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
