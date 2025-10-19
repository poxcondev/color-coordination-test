import { Box, Container, Typography, Button, Paper, Accordion, AccordionSummary, AccordionDetails, Chip, Link } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import HomeIcon from '@mui/icons-material/Home';
import BarChartIcon from '@mui/icons-material/BarChart';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Header } from '../components/common';
import { ScoreCard, CategoryChart } from '../components/exam';
import { getExamResult } from '../utils/examUtils';
import type { ExamResult } from '../types';

export default function Result() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const [result, setResult] = useState<ExamResult | null>(null);

  useEffect(() => {
    const loadResult = async () => {
      if (sessionId) {
        const examResult = await getExamResult(sessionId);
        if (examResult) {
          setResult(examResult);
        } else {
          // 結果が見つからない場合はホームに戻る
          navigate('/');
        }
      }
    };
    loadResult();
  }, [sessionId, navigate]);

  if (!result) {
    return (
      <>
        <Header title="試験結果" />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Typography>読み込み中...</Typography>
        </Container>
      </>
    );
  }

  return (
    <>
      <Header title="試験結果" />

      <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)', py: 4 }}>
        <Container maxWidth="lg">
          {/* スコアカード */}
          <Box sx={{ mb: 4 }}>
            <ScoreCard
              score={result.score}
              totalQuestions={result.totalQuestions}
              correctAnswers={result.correctAnswers}
              isPassed={result.isPassed}
            />
          </Box>

          {/* 統計情報 */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mb: 4 }}>
            <Paper sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                所要時間
              </Typography>
              <Typography variant="h5" fontWeight={600}>
                {result.timeSpent}分
              </Typography>
            </Paper>
            <Paper sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                正解率
              </Typography>
              <Typography variant="h5" fontWeight={600} color="primary">
                {Math.round(result.accuracy)}%
              </Typography>
            </Paper>
            <Paper sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                得点
              </Typography>
              <Typography variant="h5" fontWeight={600} color="secondary">
                {Math.round(result.score)}点
              </Typography>
            </Paper>
          </Box>

          {/* カテゴリー別グラフ */}
          <Box sx={{ mb: 4 }}>
            <CategoryChart categoryScores={result.categoryScores} />
          </Box>

          {/* 問題別結果 */}
          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" gutterBottom fontWeight={600}>
              問題別結果
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              各問題の正誤を確認できます
            </Typography>

            {result.questionResults.map((qr) => (
              <Accordion key={qr.questionId}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                    {qr.isCorrect ? (
                      <CheckCircleIcon color="success" />
                    ) : (
                      <CancelIcon color="error" />
                    )}
                    <Typography fontWeight={600}>問題 {qr.questionNumber}</Typography>
                    <Chip
                      label={qr.category}
                      size="small"
                      sx={{ ml: 1 }}
                    />
                    <Typography
                      variant="body2"
                      sx={{ ml: 'auto' }}
                      color={qr.isCorrect ? 'success.main' : 'error.main'}
                      fontWeight={600}
                    >
                      {qr.isCorrect ? '正解' : '不正解'}
                    </Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {/* 問題文 */}
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                        問題文
                      </Typography>
                      <Typography variant="body2" sx={{ pl: 2 }}>
                        {qr.questionText}
                      </Typography>
                    </Box>

                    {/* 選択肢一覧 */}
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                        選択肢
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, pl: 2 }}>
                        {qr.options.map((option, index) => (
                          <Box
                            key={index}
                            sx={{
                              p: 1.5,
                              borderRadius: 1,
                              border: '1px solid',
                              borderColor:
                                index === qr.correctAnswer
                                  ? 'success.main'
                                  : index === qr.selectedAnswer && !qr.isCorrect
                                  ? 'error.main'
                                  : 'divider',
                              bgcolor:
                                index === qr.correctAnswer
                                  ? 'success.light'
                                  : index === qr.selectedAnswer && !qr.isCorrect
                                  ? 'error.light'
                                  : 'transparent',
                              opacity: index === qr.correctAnswer || index === qr.selectedAnswer ? 1 : 0.7,
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="body2" fontWeight={600}>
                                {index + 1}.
                              </Typography>
                              <Typography variant="body2">
                                {option}
                              </Typography>
                              {index === qr.correctAnswer && (
                                <Chip
                                  label="正解"
                                  size="small"
                                  color="success"
                                  sx={{ ml: 'auto' }}
                                />
                              )}
                              {index === qr.selectedAnswer && (
                                <Chip
                                  label="あなたの回答"
                                  size="small"
                                  color={qr.isCorrect ? 'success' : 'error'}
                                  sx={{ ml: index === qr.correctAnswer ? 0 : 'auto' }}
                                />
                              )}
                            </Box>
                          </Box>
                        ))}
                      </Box>
                    </Box>

                    {/* あなたの回答と正解 */}
                    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                      <Paper sx={{ p: 2, bgcolor: qr.isCorrect ? 'success.light' : 'error.light' }}>
                        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                          あなたの回答
                        </Typography>
                        <Typography variant="body2">
                          {qr.selectedAnswer !== null
                            ? `選択肢 ${qr.selectedAnswer + 1}: ${qr.options[qr.selectedAnswer]}`
                            : '未回答'}
                        </Typography>
                      </Paper>
                      <Paper sx={{ p: 2, bgcolor: 'success.light' }}>
                        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                          正解
                        </Typography>
                        <Typography variant="body2">
                          選択肢 {qr.correctAnswer + 1}: {qr.options[qr.correctAnswer]}
                        </Typography>
                      </Paper>
                    </Box>

                    {/* 解説 */}
                    {qr.explanation && (
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                          解説
                        </Typography>
                        <Paper sx={{ p: 2, bgcolor: 'background.default' }}>
                          <Typography variant="body2">
                            {qr.explanation}
                          </Typography>
                        </Paper>
                      </Box>
                    )}

                    {/* 参考資料 */}
                    {qr.referenceUrl && (
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                          参考資料
                        </Typography>
                        <Link
                          href={qr.referenceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
                        >
                          <OpenInNewIcon fontSize="small" />
                          <Typography variant="body2">
                            {qr.referenceUrl}
                          </Typography>
                        </Link>
                      </Box>
                    )}
                  </Box>
                </AccordionDetails>
              </Accordion>
            ))}
          </Paper>

          {/* アクションボタン */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<BarChartIcon />}
              onClick={() => navigate('/statistics')}
              size="large"
            >
              統計を見る
            </Button>
            <Button
              variant="contained"
              startIcon={<HomeIcon />}
              onClick={() => navigate('/')}
              size="large"
            >
              ホームに戻る
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
}
