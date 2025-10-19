import type { ExamPattern } from '../types';
import { grade1Patterns } from './grade1';
import { grade2Patterns } from './grade2';
import { grade3Patterns } from './grade3';

/**
 * 色彩検定模擬試験の試験データ統合エクスポート
 *
 * データソース:
 * - 色彩検定協会公式サイト (https://www.aft.or.jp/)
 * - 公式テキストの内容に基づいた模擬問題
 */

// 全級のパターンをエクスポート
export { grade1Patterns } from './grade1';
export { grade2Patterns } from './grade2';
export { grade3Patterns } from './grade3';

/**
 * パターンIDから試験パターンを取得する関数
 * @param grade - 級（1, 2, 3）
 * @param patternId - パターンID（数字のみまたは "gradeX-patternY" 形式）
 * @returns 試験パターン、見つからない場合はnull
 */
export function getExamPattern(grade: number, patternId: string): ExamPattern | null {
  let patterns: ExamPattern[] = [];

  switch (grade) {
    case 3:
      patterns = grade3Patterns;
      break;
    case 2:
      patterns = grade2Patterns;
      break;
    case 1:
      patterns = grade1Patterns;
      break;
    default:
      return null;
  }

  // patternIdが数字のみの場合は "gradeX-patternY" の形式に変換
  const fullPatternId = patternId.includes('-')
    ? patternId
    : `grade${grade}-pattern${patternId}`;

  return patterns.find((p) => p.patternId === fullPatternId) || null;
}

/**
 * データソース引用:
 * - 色彩検定協会公式サイト (https://www.aft.or.jp/)
 * - 色彩検定公式テキストの内容に基づく
 * - 実際の試験問題の傾向と出題範囲を参考に作成
 */
