import type { ExamPattern } from '../../types';
import { pattern1Questions } from './pattern1';
import { pattern2Questions } from './pattern2';
import { pattern3Questions } from './pattern3';
import { pattern4Questions } from './pattern4';
import { pattern5Questions } from './pattern5';

/**
 * 2級 色彩検定の試験データ
 *
 * データソース:
 * - 色彩検定協会公式サイト (https://www.aft.or.jp/)
 * - 公式テキストの内容に基づいた模擬問題
 *
 * 試験時間: 80分 (実際は70分だが80分に設定)
 */

export const grade2Patterns: ExamPattern[] = [
  {
    patternId: 'grade2-pattern1',
    grade: 2,
    title: '2級 模擬試験 第1回',
    timeLimit: 80,
    questions: pattern1Questions,
  },
  {
    patternId: 'grade2-pattern2',
    grade: 2,
    title: '2級 模擬試験 第2回',
    timeLimit: 80,
    questions: pattern2Questions,
  },
  {
    patternId: 'grade2-pattern3',
    grade: 2,
    title: '2級 模擬試験 第3回',
    timeLimit: 80,
    questions: pattern3Questions,
  },
  {
    patternId: 'grade2-pattern4',
    grade: 2,
    title: '2級 模擬試験 第4回',
    timeLimit: 80,
    questions: pattern4Questions,
  },
  {
    patternId: 'grade2-pattern5',
    grade: 2,
    title: '2級 模擬試験 第5回',
    timeLimit: 80,
    questions: pattern5Questions,
  },
];

/**
 * データソース引用:
 * - 色彩検定協会公式サイト (https://www.aft.or.jp/)
 * - 色彩検定公式テキストの内容に基づく
 */
