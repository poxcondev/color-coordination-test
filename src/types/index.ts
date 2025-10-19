/**
 * 色彩検定模擬試験アプリケーションの型定義
 */

// 級の定義
export type Grade = 1 | 2 | 3;

// 問題のカテゴリー（ジャンル）
export type QuestionCategory =
  | '光と色'
  | '色の表示'
  | '色の分類'
  | '色の三属性'
  | '色彩心理'
  | '色彩調和'
  | '色彩効果'
  | '色の見え方'
  | '配色'
  | 'PCCS'
  | '色名'
  | 'ファッション'
  | 'インテリア'
  | '表色系'
  | '照明'
  | '視覚'
  | '配色技法'
  | '配色イメージ'
  | 'プロダクトデザイン'
  | 'インテリアカラー'
  | 'エクステリア'
  | '色彩と文化'
  | '配色調和'
  | 'ビジュアルデザイン'
  | '色彩の歴史'
  | '色の知覚'
  | '測色'
  | '光源'
  | '染色'
  | 'ファッションビジネス'
  | '環境色彩'
  | 'ユニバーサルデザイン'
  | '色材'
  | '色彩と照明'
  | '色彩計画'
  | '色彩マーケティング'
  | '環境'
  | '歴史'
  | 'その他';

// 問題の型定義
export interface Question {
  id: string;
  questionNumber: number;
  category: QuestionCategory;
  questionText: string;
  image?: string; // 画像のパス（オプション）
  options: string[]; // 選択肢（通常4択）
  correctAnswer: number; // 正解のインデックス（0-3）
  explanation?: string; // 解説（オプション）
  referenceUrl?: string; // 参考資料のURL（オプション）
}

// 試験パターンの型定義
export interface ExamPattern {
  patternId: string;
  grade: Grade;
  title: string; // 例: "3級 模擬試験 第1回"
  timeLimit: number; // 制限時間（分）
  questions: Question[];
}

// 回答の型定義
export interface Answer {
  questionId: string;
  selectedAnswer: number | null; // 選択した回答のインデックス（未回答の場合null）
}

// 試験セッションの型定義
export interface ExamSession {
  sessionId: string;
  patternId: string;
  grade: Grade;
  startTime: number; // 開始時刻（タイムスタンプ）
  answers: Answer[];
  isCompleted: boolean;
}

// 採点結果の型定義
export interface QuestionResult {
  questionId: string;
  questionNumber: number;
  category: QuestionCategory;
  questionText: string;
  options: string[];
  isCorrect: boolean;
  selectedAnswer: number | null;
  correctAnswer: number;
  explanation?: string;
  referenceUrl?: string;
}

// カテゴリー別成績
export interface CategoryScore {
  category: QuestionCategory;
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number; // 正解率（0-100）
}

// 試験結果の型定義
export interface ExamResult {
  sessionId: string;
  patternId: string;
  grade: Grade;
  totalQuestions: number;
  correctAnswers: number;
  score: number; // 得点（0-100）
  accuracy: number; // 正解率（0-100）
  isPassed: boolean; // 合格判定
  timeSpent: number; // 所要時間（分）
  completedAt: number; // 完了時刻（タイムスタンプ）
  questionResults: QuestionResult[];
  categoryScores: CategoryScore[];
}

// 試験履歴
export interface ExamHistory {
  results: ExamResult[];
}

// ルートパラメータの型定義
export interface ExamRouteParams {
  grade: string;
  patternId: string;
}
