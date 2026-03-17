'use client';

import { useState, useCallback } from 'react';
import { calculate, validateResult, formatResult } from '@/lib/calculator';
import { Operator, HistoryEntry } from '@/types/calculator';

export function useCalculator() {
  const [displayValue, setDisplayValue] = useState('0');
  const [formula, setFormula] = useState('');
  const [currentInput, setCurrentInput] = useState('0');
  const [operator, setOperator] = useState<Operator | null>(null);
  const [leftOperand, setLeftOperand] = useState<number | null>(null);
  const [isResult, setIsResult] = useState(false);
  const [isError, setIsError] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // 数字ボタン押下時の処理
  const handleNumber = useCallback((digit: string) => {
    if (isError) return;

    if (isResult) {
      // 結果表示後に数字を押すと新しい計算を開始
      setCurrentInput(digit);
      setDisplayValue(digit);
      setFormula('');
      setOperator(null);
      setLeftOperand(null);
      setIsResult(false);
      return;
    }

    // 先頭が0の場合は置き換え、それ以外は末尾に追加
    const newInput = currentInput === '0' ? digit : currentInput + digit;
    setCurrentInput(newInput);
    setDisplayValue(newInput);
  }, [isError, isResult, currentInput]);

  // 小数点ボタン押下時の処理
  const handleDecimal = useCallback(() => {
    if (isError) return;

    if (isResult) {
      // 結果表示後に小数点を押すと「0.」で新しい計算を開始
      setCurrentInput('0.');
      setDisplayValue('0.');
      setFormula('');
      setOperator(null);
      setLeftOperand(null);
      setIsResult(false);
      return;
    }

    // 既に小数点がある場合は無視
    if (currentInput.includes('.')) return;

    const newInput = currentInput + '.';
    setCurrentInput(newInput);
    setDisplayValue(newInput);
  }, [isError, isResult, currentInput]);

  // 二項演算を実行し、結果を返す（エラー時はnull）
  const performCalculation = useCallback((left: number, op: Operator, right: number): number | null => {
    try {
      const result = calculate(left, op, right);
      return validateResult(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : '計算エラー';
      setDisplayValue(message);
      setIsError(true);
      return null;
    }
  }, []);

  // 演算子ボタン押下時の処理
  const handleOperator = useCallback((op: string) => {
    if (isError) return;

    const newOp = op as Operator;

    if (isResult) {
      // 結果表示後に演算子を押すと、結果を左辺として継続計算
      const resultValue = parseFloat(displayValue);
      setLeftOperand(resultValue);
      setOperator(newOp);
      setFormula(`${formatResult(resultValue)} ${op}`);
      setCurrentInput('0');
      setIsResult(false);
      return;
    }

    if (operator && leftOperand !== null && currentInput !== '0') {
      // 前の演算がある場合は先に計算してから新しい演算子をセット
      const right = parseFloat(currentInput);
      const result = performCalculation(leftOperand, operator, right);
      if (result === null) return;

      setLeftOperand(result);
      setOperator(newOp);
      setFormula(`${formatResult(result)} ${op}`);
      setDisplayValue(formatResult(result));
      setCurrentInput('0');
    } else if (operator && currentInput === '0') {
      // 連続して演算子を押した場合は最後の演算子に置き換え
      setOperator(newOp);
      setFormula(`${formatResult(leftOperand!)} ${op}`);
    } else {
      // 最初の演算子入力
      const left = parseFloat(currentInput);
      setLeftOperand(left);
      setOperator(newOp);
      setFormula(`${formatResult(left)} ${op}`);
      setCurrentInput('0');
    }
  }, [isError, isResult, displayValue, operator, leftOperand, currentInput, performCalculation]);

  // イコールボタン押下時の処理
  const handleEquals = useCallback(() => {
    if (isError) return;
    if (operator === null || leftOperand === null) return;

    const right = parseFloat(currentInput);
    const formulaStr = `${formatResult(leftOperand)} ${operator} ${formatResult(right)}`;

    // 計算を実行
    const result = performCalculation(leftOperand, operator, right);
    if (result === null) return;

    const resultStr = formatResult(result);
    setDisplayValue(resultStr);
    setFormula(formulaStr);
    setCurrentInput(resultStr);
    setLeftOperand(null);
    setOperator(null);
    setIsResult(true);

    // 計算履歴に追加（新しい計算が先頭）
    setHistory(prev => [{ formula: formulaStr, result: resultStr }, ...prev]);
  }, [isError, operator, leftOperand, currentInput, performCalculation]);

  // 全クリア（CA）: すべての状態を初期化
  const handleAllClear = useCallback(() => {
    setDisplayValue('0');
    setFormula('');
    setCurrentInput('0');
    setOperator(null);
    setLeftOperand(null);
    setIsResult(false);
    setIsError(false);
  }, []);

  // クリア（C）: 現在の入力値のみクリア、エラー時は全クリア
  const handleClear = useCallback(() => {
    if (isError) {
      handleAllClear();
      return;
    }
    setCurrentInput('0');
    setDisplayValue('0');
  }, [isError, handleAllClear]);

  // バックスペース: 入力中の数値の最後の1文字を削除
  const handleBackspace = useCallback(() => {
    if (isError || isResult) return;

    if (currentInput.length <= 1) {
      setCurrentInput('0');
      setDisplayValue('0');
    } else {
      const newInput = currentInput.slice(0, -1);
      setCurrentInput(newInput);
      setDisplayValue(newInput);
    }
  }, [isError, isResult, currentInput]);

  return {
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
  };
}
