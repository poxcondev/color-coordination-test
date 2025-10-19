import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { ExamPattern, Answer, ExamSession } from '../types';

interface ExamContextType {
  examPattern: ExamPattern | null;
  currentQuestionIndex: number;
  answers: Answer[];
  startTime: number | null;
  isExamStarted: boolean;
  initializeExam: (pattern: ExamPattern) => void;
  setAnswer: (questionId: string, answer: number) => void;
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  completeExam: () => void;
  resetExam: () => void;
}

const ExamContext = createContext<ExamContextType | undefined>(undefined);

export function useExam() {
  const context = useContext(ExamContext);
  if (!context) {
    throw new Error('useExam must be used within ExamProvider');
  }
  return context;
}

interface ExamProviderProps {
  children: ReactNode;
}

export function ExamProvider({ children }: ExamProviderProps) {
  const [examPattern, setExamPattern] = useState<ExamPattern | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [isExamStarted, setIsExamStarted] = useState(false);

  // 試験の初期化
  const initializeExam = useCallback((pattern: ExamPattern) => {
    // 回答配列の初期化
    const initialAnswers: Answer[] = pattern.questions.map((q) => ({
      questionId: q.id,
      selectedAnswer: null,
    }));

    // localStorageから復元を試みる
    const savedSession = localStorage.getItem(`exam_session_${pattern.patternId}`);
    let restoredAnswers = initialAnswers;
    let restoredStartTime = Date.now();

    if (savedSession) {
      try {
        const session: ExamSession = JSON.parse(savedSession);
        if (!session.isCompleted) {
          restoredAnswers = session.answers;
          restoredStartTime = session.startTime;
        }
      } catch (e) {
        console.error('Failed to restore session:', e);
      }
    }

    // 状態を更新（この順序が重要：まずリセットしてから新しい値を設定）
    setExamPattern(pattern);
    setCurrentQuestionIndex(0);
    setAnswers(restoredAnswers);
    setStartTime(restoredStartTime);
    setIsExamStarted(true);
  }, []);

  // 回答を設定
  const setAnswer = useCallback((questionId: string, answer: number) => {
    setAnswers((prev) => {
      const newAnswers = prev.map((a) =>
        a.questionId === questionId ? { ...a, selectedAnswer: answer } : a
      );

      // localStorageに保存
      if (examPattern) {
        const session: ExamSession = {
          sessionId: `session_${Date.now()}`,
          patternId: examPattern.patternId,
          grade: examPattern.grade,
          startTime: startTime || Date.now(),
          answers: newAnswers,
          isCompleted: false,
        };
        localStorage.setItem(`exam_session_${examPattern.patternId}`, JSON.stringify(session));
      }

      return newAnswers;
    });
  }, [examPattern, startTime]);

  // 特定の問題に移動
  const goToQuestion = useCallback((index: number) => {
    if (examPattern && index >= 0 && index < examPattern.questions.length) {
      setCurrentQuestionIndex(index);
    }
  }, [examPattern]);

  // 次の問題へ
  const nextQuestion = useCallback(() => {
    if (examPattern && currentQuestionIndex < examPattern.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  }, [examPattern, currentQuestionIndex]);

  // 前の問題へ
  const previousQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  }, [currentQuestionIndex]);

  // 試験完了
  const completeExam = useCallback(() => {
    if (examPattern) {
      const session: ExamSession = {
        sessionId: `session_${Date.now()}`,
        patternId: examPattern.patternId,
        grade: examPattern.grade,
        startTime: startTime || Date.now(),
        answers,
        isCompleted: true,
      };
      localStorage.setItem(`exam_session_${examPattern.patternId}_completed`, JSON.stringify(session));
      localStorage.removeItem(`exam_session_${examPattern.patternId}`);
    }
  }, [examPattern, startTime, answers]);

  // 試験をリセット
  const resetExam = useCallback(() => {
    if (examPattern) {
      localStorage.removeItem(`exam_session_${examPattern.patternId}`);
    }
    setExamPattern(null);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setStartTime(null);
    setIsExamStarted(false);
  }, [examPattern]);

  return (
    <ExamContext.Provider
      value={{
        examPattern,
        currentQuestionIndex,
        answers,
        startTime,
        isExamStarted,
        initializeExam,
        setAnswer,
        goToQuestion,
        nextQuestion,
        previousQuestion,
        completeExam,
        resetExam,
      }}
    >
      {children}
    </ExamContext.Provider>
  );
}
