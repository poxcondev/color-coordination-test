import { Box, Container, Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Header } from '../components/common';
import { QuestionDisplay, ExamNavigation, ExamTimer } from '../components/exam';
import { useExam } from '../contexts/ExamContext';
import { getExamPattern } from '../data';
import { gradeExam, saveExamResult } from '../utils/examUtils';

export default function Exam() {
  const { grade, patternId } = useParams<{ grade: string; patternId: string }>();
  const navigate = useNavigate();
  const {
    examPattern,
    currentQuestionIndex,
    answers,
    startTime,
    initializeExam,
    setAnswer,
    nextQuestion,
    previousQuestion,
    completeExam,
  } = useExam();

  const [isCompleteDialogOpen, setIsCompleteDialogOpen] = useState(false);

  // 試験の初期化
  useEffect(() => {
    if (grade && patternId) {
      const pattern = getExamPattern(parseInt(grade, 10), patternId);
      if (pattern) {
        initializeExam(pattern);
      } else {
        // パターンが見つからない場合はホームに戻る
        navigate('/');
      }
    }
  }, [grade, patternId, initializeExam, navigate]);

  // 試験パターンがロードされていない場合
  if (!examPattern) {
    return (
      <>
        <Header title="試験画面" />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Typography>読み込み中...</Typography>
        </Container>
      </>
    );
  }

  const currentQuestion = examPattern.questions[currentQuestionIndex];
  const currentAnswer = answers.find((a) => a.questionId === currentQuestion.id);

  const handleAnswerChange = (answer: number) => {
    setAnswer(currentQuestion.id, answer);
  };

  const handleCompleteClick = () => {
    setIsCompleteDialogOpen(true);
  };

  const handleConfirmComplete = async () => {
    if (!examPattern || !startTime) return;

    const endTime = Date.now();
    const result = gradeExam(examPattern, answers, startTime, endTime);
    await saveExamResult(result);
    completeExam();
    setIsCompleteDialogOpen(false);
    navigate(`/result/${result.sessionId}`);
  };

  const handleTimeUp = async () => {
    if (!examPattern || !startTime) return;

    const endTime = Date.now();
    const result = gradeExam(examPattern, answers, startTime, endTime);
    await saveExamResult(result);
    completeExam();
    navigate(`/result/${result.sessionId}`);
  };

  const unansweredCount = answers.filter((a) => a.selectedAnswer === null).length;

  return (
    <>
      <Header title={examPattern.title} />

      <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)' }}>
        <Container maxWidth="lg" sx={{ py: 3 }}>
          {/* タイマーとステータス */}
          <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
            <Box sx={{ flex: 1, minWidth: 250 }}>
              <ExamTimer totalMinutes={examPattern.timeLimit} onTimeUp={handleTimeUp} />
            </Box>
          </Box>

          {/* 問題表示 */}
          <Box sx={{ mb: 3 }}>
            <QuestionDisplay
              question={currentQuestion}
              selectedAnswer={currentAnswer?.selectedAnswer ?? null}
              onAnswerChange={handleAnswerChange}
            />
          </Box>

          {/* ナビゲーション */}
          <ExamNavigation
            currentQuestion={currentQuestionIndex + 1}
            totalQuestions={examPattern.questions.length}
            onPrevious={previousQuestion}
            onNext={nextQuestion}
            onComplete={handleCompleteClick}
            canGoBack={currentQuestionIndex > 0}
            canGoNext={currentQuestionIndex < examPattern.questions.length - 1}
            isLastQuestion={currentQuestionIndex === examPattern.questions.length - 1}
          />
        </Container>
      </Box>

      {/* 試験完了確認ダイアログ */}
      <Dialog open={isCompleteDialogOpen} onClose={() => setIsCompleteDialogOpen(false)}>
        <DialogTitle>試験を完了しますか？</DialogTitle>
        <DialogContent>
          <Typography variant="body1" gutterBottom>
            試験を完了すると、回答内容が確定されます。
          </Typography>
          {unansweredCount > 0 && (
            <Typography variant="body2" color="warning.main" sx={{ mt: 2 }}>
              未回答の問題が {unansweredCount} 問あります。
            </Typography>
          )}
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            よろしいですか？
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsCompleteDialogOpen(false)}>キャンセル</Button>
          <Button onClick={handleConfirmComplete} variant="contained" color="success">
            完了する
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
