import type { ExamPattern } from '../../types';
import { pattern1Questions } from './pattern1';
import { pattern2Questions } from './pattern2';
import { pattern3Questions } from './pattern3';
import { pattern4Questions } from './pattern4';
import { pattern5Questions } from './pattern5';

/**
 * 3級 色彩検定の試験データ
 *
 * データソース:
 * - 色彩検定協会公式サイト (https://www.aft.or.jp/)
 * - 公式テキストの内容に基づいた模擬問題
 *
 * 試験時間: 70分 (実際は60分だが70分に設定)
 */

export const grade3Patterns: ExamPattern[] = [
  {
    patternId: 'grade3-pattern1',
    grade: 3,
    title: '3級 模擬試験 第1回',
    timeLimit: 70,
    questions: pattern1Questions,
  },
  {
    patternId: 'grade3-pattern2',
    grade: 3,
    title: '3級 模擬試験 第2回',
    timeLimit: 70,
    questions: pattern2Questions,
  },
  {
    patternId: 'grade3-pattern3',
    grade: 3,
    title: '3級 模擬試験 第3回',
    timeLimit: 70,
    questions: pattern3Questions,
  },
  {
    patternId: 'grade3-pattern4',
    grade: 3,
    title: '3級 模擬試験 第4回',
    timeLimit: 70,
    questions: pattern4Questions,
  },
  {
    patternId: 'grade3-pattern5',
    grade: 3,
    title: '3級 模擬試験 第5回',
    timeLimit: 70,
    questions: pattern5Questions,
  },
];

/**
 * データソース引用:
 * - 色彩検定協会公式サイト (https://www.aft.or.jp/)
 * - 色彩検定公式テキストの内容に基づく
 */
