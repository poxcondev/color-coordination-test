import type { ExamPattern, Question } from '../types';

// 3級のダミー問題データ（10問のみ - デモ用）
const grade3Questions: Question[] = [
  {
    id: 'q1',
    questionNumber: 1,
    category: '色の表示',
    questionText: '光の三原色として正しい組み合わせはどれですか？',
    options: [
      '赤・黄・青',
      '赤・緑・青',
      'シアン・マゼンタ・イエロー',
      '赤・青・紫',
    ],
    correctAnswer: 1,
    explanation: '光の三原色は赤(Red)・緑(Green)・青(Blue)で、RGBと呼ばれます。',
  },
  {
    id: 'q2',
    questionNumber: 2,
    category: '色の表示',
    questionText: '色料の三原色として正しい組み合わせはどれですか？',
    options: [
      '赤・黄・青',
      '赤・緑・青',
      'シアン・マゼンタ・イエロー',
      '赤・青・紫',
    ],
    correctAnswer: 2,
    explanation: '色料の三原色はシアン(Cyan)・マゼンタ(Magenta)・イエロー(Yellow)で、CMYと呼ばれます。',
  },
  {
    id: 'q3',
    questionNumber: 3,
    category: '配色',
    questionText: '補色の組み合わせとして正しいものはどれですか？',
    options: [
      '赤と青',
      '赤と緑',
      '青と黄',
      '緑と紫',
    ],
    correctAnswer: 1,
    explanation: '補色とは色相環で正反対に位置する色同士の組み合わせです。赤と緑は補色の関係にあります。',
  },
  {
    id: 'q4',
    questionNumber: 4,
    category: '色彩心理',
    questionText: '暖色に分類される色はどれですか？',
    options: [
      '青',
      '緑',
      'オレンジ',
      '紫',
    ],
    correctAnswer: 2,
    explanation: 'オレンジは暖かさを感じさせる暖色に分類されます。',
  },
  {
    id: 'q5',
    questionNumber: 5,
    category: '色彩心理',
    questionText: '寒色に分類される色はどれですか？',
    options: [
      '赤',
      '青',
      '黄',
      'オレンジ',
    ],
    correctAnswer: 1,
    explanation: '青は冷たさを感じさせる寒色に分類されます。',
  },
  {
    id: 'q6',
    questionNumber: 6,
    category: '色彩調和',
    questionText: '明度が高い色の説明として正しいものはどれですか？',
    options: [
      '暗い色',
      '明るい色',
      '鮮やかな色',
      'くすんだ色',
    ],
    correctAnswer: 1,
    explanation: '明度が高いとは、色が明るいことを意味します。',
  },
  {
    id: 'q7',
    questionNumber: 7,
    category: '色彩調和',
    questionText: '彩度が高い色の説明として正しいものはどれですか？',
    options: [
      '暗い色',
      '明るい色',
      '鮮やかな色',
      'くすんだ色',
    ],
    correctAnswer: 2,
    explanation: '彩度が高いとは、色が鮮やかであることを意味します。',
  },
  {
    id: 'q8',
    questionNumber: 8,
    category: '光と色',
    questionText: '虹の色は何色ありますか？',
    options: [
      '5色',
      '6色',
      '7色',
      '8色',
    ],
    correctAnswer: 2,
    explanation: '虹は通常7色（赤・橙・黄・緑・青・藍・紫）とされています。',
  },
  {
    id: 'q9',
    questionNumber: 9,
    category: 'ファッション',
    questionText: 'パーソナルカラーの4シーズンに含まれないものはどれですか？',
    options: [
      'スプリング',
      'サマー',
      'オータム',
      'レイン',
    ],
    correctAnswer: 3,
    explanation: 'パーソナルカラーの4シーズンは、スプリング・サマー・オータム・ウィンターです。',
  },
  {
    id: 'q10',
    questionNumber: 10,
    category: 'インテリア',
    questionText: 'インテリアにおいて、部屋を広く見せる効果がある色はどれですか？',
    options: [
      '暗い色',
      '明るい色',
      '赤系の色',
      '黒',
    ],
    correctAnswer: 1,
    explanation: '明るい色は膨張色とも呼ばれ、部屋を広く見せる効果があります。',
  },
];

// 2級のダミー問題データ
const grade2Questions: Question[] = grade3Questions.map((q, i) => ({
  ...q,
  id: `q${i + 1}`,
  questionNumber: i + 1,
  questionText: `【2級】${q.questionText}`,
}));

// 1級のダミー問題データ
const grade1Questions: Question[] = grade3Questions.map((q, i) => ({
  ...q,
  id: `q${i + 1}`,
  questionNumber: i + 1,
  questionText: `【1級】${q.questionText}`,
}));

// 3級のパターンデータ
export const grade3Patterns: ExamPattern[] = [
  {
    patternId: 'grade3-pattern1',
    grade: 3,
    title: '3級 模擬試験 第1回',
    timeLimit: 70,
    questions: grade3Questions,
  },
  {
    patternId: 'grade3-pattern2',
    grade: 3,
    title: '3級 模擬試験 第2回',
    timeLimit: 70,
    questions: grade3Questions,
  },
  {
    patternId: 'grade3-pattern3',
    grade: 3,
    title: '3級 模擬試験 第3回',
    timeLimit: 70,
    questions: grade3Questions,
  },
  {
    patternId: 'grade3-pattern4',
    grade: 3,
    title: '3級 模擬試験 第4回',
    timeLimit: 70,
    questions: grade3Questions,
  },
  {
    patternId: 'grade3-pattern5',
    grade: 3,
    title: '3級 模擬試験 第5回',
    timeLimit: 70,
    questions: grade3Questions,
  },
];

// 2級のパターンデータ
export const grade2Patterns: ExamPattern[] = [
  {
    patternId: 'grade2-pattern1',
    grade: 2,
    title: '2級 模擬試験 第1回',
    timeLimit: 80,
    questions: grade2Questions,
  },
  {
    patternId: 'grade2-pattern2',
    grade: 2,
    title: '2級 模擬試験 第2回',
    timeLimit: 80,
    questions: grade2Questions,
  },
  {
    patternId: 'grade2-pattern3',
    grade: 2,
    title: '2級 模擬試験 第3回',
    timeLimit: 80,
    questions: grade2Questions,
  },
  {
    patternId: 'grade2-pattern4',
    grade: 2,
    title: '2級 模擬試験 第4回',
    timeLimit: 80,
    questions: grade2Questions,
  },
  {
    patternId: 'grade2-pattern5',
    grade: 2,
    title: '2級 模擬試験 第5回',
    timeLimit: 80,
    questions: grade2Questions,
  },
];

// 1級のパターンデータ
export const grade1Patterns: ExamPattern[] = [
  {
    patternId: 'grade1-pattern1',
    grade: 1,
    title: '1級 模擬試験 第1回',
    timeLimit: 90,
    questions: grade1Questions,
  },
  {
    patternId: 'grade1-pattern2',
    grade: 1,
    title: '1級 模擬試験 第2回',
    timeLimit: 90,
    questions: grade1Questions,
  },
  {
    patternId: 'grade1-pattern3',
    grade: 1,
    title: '1級 模擬試験 第3回',
    timeLimit: 90,
    questions: grade1Questions,
  },
  {
    patternId: 'grade1-pattern4',
    grade: 1,
    title: '1級 模擬試験 第4回',
    timeLimit: 90,
    questions: grade1Questions,
  },
  {
    patternId: 'grade1-pattern5',
    grade: 1,
    title: '1級 模擬試験 第5回',
    timeLimit: 90,
    questions: grade1Questions,
  },
];

// パターンIDから試験パターンを取得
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

  return patterns.find((p) => p.patternId === `grade${grade}-pattern${patternId}`) || null;
}
