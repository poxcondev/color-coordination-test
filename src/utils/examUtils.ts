import type { ExamPattern, Answer, ExamResult, QuestionResult, CategoryScore } from '../types';
import { saveExamResultToDB, getExamResultFromDB } from './indexedDB';

/**
 * 試験の採点を行う
 */
export function gradeExam(
  examPattern: ExamPattern,
  answers: Answer[],
  startTime: number,
  endTime: number
): ExamResult {
  const questionResults: QuestionResult[] = [];
  let correctCount = 0;

  // 各問題を採点
  examPattern.questions.forEach((question) => {
    const answer = answers.find((a) => a.questionId === question.id);
    const isCorrect = answer?.selectedAnswer === question.correctAnswer;

    if (isCorrect) {
      correctCount++;
    }

    questionResults.push({
      questionId: question.id,
      questionNumber: question.questionNumber,
      category: question.category,
      questionText: question.questionText,
      options: question.options,
      isCorrect,
      selectedAnswer: answer?.selectedAnswer ?? null,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      referenceUrl: question.referenceUrl,
    });
  });

  // カテゴリー別の成績を計算
  const categoryScores = calculateCategoryScores(examPattern, questionResults);

  // 総合成績を計算
  const totalQuestions = examPattern.questions.length;
  const accuracy = (correctCount / totalQuestions) * 100;
  const score = accuracy;

  // 合格判定（70%以上で合格）
  const isPassed = accuracy >= 70;

  // 所要時間（分）
  const timeSpent = Math.round((endTime - startTime) / 1000 / 60);

  return {
    sessionId: `session_${endTime}`,
    patternId: examPattern.patternId,
    grade: examPattern.grade,
    totalQuestions,
    correctAnswers: correctCount,
    score,
    accuracy,
    isPassed,
    timeSpent,
    completedAt: endTime,
    questionResults,
    categoryScores,
  };
}

/**
 * カテゴリー別の成績を計算
 */
function calculateCategoryScores(
  examPattern: ExamPattern,
  questionResults: QuestionResult[]
): CategoryScore[] {
  const categoryMap = new Map<string, { total: number; correct: number }>();

  // カテゴリーごとの正解数と総数を集計
  examPattern.questions.forEach((question) => {
    const result = questionResults.find((r) => r.questionId === question.id);
    const category = question.category;

    if (!categoryMap.has(category)) {
      categoryMap.set(category, { total: 0, correct: 0 });
    }

    const stats = categoryMap.get(category)!;
    stats.total++;
    if (result?.isCorrect) {
      stats.correct++;
    }
  });

  // CategoryScoreの配列に変換
  const categoryScores: CategoryScore[] = [];
  categoryMap.forEach((stats, category) => {
    categoryScores.push({
      category: category as any,
      totalQuestions: stats.total,
      correctAnswers: stats.correct,
      accuracy: (stats.correct / stats.total) * 100,
    });
  });

  // 正解率の降順でソート
  return categoryScores.sort((a, b) => b.accuracy - a.accuracy);
}

/**
 * 結果をIndexedDBに保存
 */
export async function saveExamResult(result: ExamResult): Promise<void> {
  await saveExamResultToDB(result);
}

/**
 * 結果をIndexedDBから取得
 */
export async function getExamResult(sessionId: string): Promise<ExamResult | null> {
  return await getExamResultFromDB(sessionId);
}
