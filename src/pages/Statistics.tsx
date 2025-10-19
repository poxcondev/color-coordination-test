import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  IconButton,
} from '@mui/material';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts';
import { Header } from '../components/common';
import { getExamResultsByGrade } from '../utils/indexedDB';
import type { ExamResult, Grade, CategoryScore } from '../types';

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6', '#ef4444'];

export default function Statistics() {
  const navigate = useNavigate();
  const [currentGrade, setCurrentGrade] = useState<Grade>(3);
  const [results, setResults] = useState<ExamResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResults(currentGrade);
  }, [currentGrade]);

  const loadResults = async (grade: Grade) => {
    setLoading(true);
    try {
      const data = await getExamResultsByGrade(grade);
      setResults(data);
    } catch (error) {
      console.error('Failed to load results:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: Grade) => {
    setCurrentGrade(newValue);
  };

  const handleViewResult = (sessionId: string) => {
    navigate(`/result/${sessionId}`);
  };

  // カテゴリー別の平均正解率を計算
  const calculateAverageCategoryScores = (): CategoryScore[] => {
    if (results.length === 0) return [];

    const categoryMap = new Map<string, { totalAccuracy: number; count: number; totalCorrect: number; totalQuestions: number }>();

    results.forEach((result) => {
      result.categoryScores.forEach((cs) => {
        if (!categoryMap.has(cs.category)) {
          categoryMap.set(cs.category, { totalAccuracy: 0, count: 0, totalCorrect: 0, totalQuestions: 0 });
        }
        const stats = categoryMap.get(cs.category)!;
        stats.totalAccuracy += cs.accuracy;
        stats.count++;
        stats.totalCorrect += cs.correctAnswers;
        stats.totalQuestions += cs.totalQuestions;
      });
    });

    const averageScores: CategoryScore[] = [];
    categoryMap.forEach((stats, category) => {
      averageScores.push({
        category: category as any,
        totalQuestions: stats.totalQuestions,
        correctAnswers: stats.totalCorrect,
        accuracy: stats.totalAccuracy / stats.count,
      });
    });

    return averageScores.sort((a, b) => b.accuracy - a.accuracy);
  };

  const averageCategoryScores = calculateAverageCategoryScores();
  const chartData = averageCategoryScores.map((cs) => ({
    category: cs.category,
    accuracy: Math.round(cs.accuracy),
  }));

  return (
    <>
      <Header title="統計" />

      <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)', py: 4 }}>
        <Container maxWidth="lg">
          {/* タブ */}
          <Paper sx={{ mb: 4 }}>
            <Tabs
              value={currentGrade}
              onChange={handleTabChange}
              variant="fullWidth"
              sx={{
                '& .MuiTab-root': {
                  fontWeight: 600,
                  fontSize: '1rem',
                },
              }}
            >
              <Tab label="3級" value={3} />
              <Tab label="2級" value={2} />
              <Tab label="1級" value={1} />
            </Tabs>
          </Paper>

          {loading ? (
            <Typography>読み込み中...</Typography>
          ) : results.length === 0 ? (
            <Paper sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="h6" color="text.secondary">
                {currentGrade}級の受験記録がありません
              </Typography>
              <Button
                variant="contained"
                sx={{ mt: 2 }}
                onClick={() => navigate(`/grade/${currentGrade}`)}
              >
                {currentGrade}級の模擬試験を受ける
              </Button>
            </Paper>
          ) : (
            <>
              {/* カテゴリー別平均正解率グラフ */}
              <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6" gutterBottom fontWeight={600}>
                  カテゴリー別平均正解率
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  過去{results.length}回の受験データから算出
                </Typography>

                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="category"
                        angle={-45}
                        textAnchor="end"
                        height={100}
                        interval={0}
                        style={{ fontSize: '0.75rem' }}
                      />
                      <YAxis domain={[0, 100]} label={{ value: '正解率 (%)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload;
                            return (
                              <Box
                                sx={{
                                  bgcolor: 'background.paper',
                                  p: 1.5,
                                  border: '1px solid',
                                  borderColor: 'divider',
                                  borderRadius: 1,
                                }}
                              >
                                <Typography variant="body2" fontWeight={600}>
                                  {data.category}
                                </Typography>
                                <Typography variant="body2" color="primary">
                                  平均正解率: {data.accuracy}%
                                </Typography>
                              </Box>
                            );
                          }
                          return null;
                        }}
                      />
                      <Legend />
                      <Bar dataKey="accuracy" name="平均正解率 (%)">
                        {chartData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <Typography color="text.secondary">データがありません</Typography>
                )}
              </Paper>

              {/* 受験履歴テーブル */}
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom fontWeight={600}>
                  受験履歴
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  過去の受験記録を確認できます
                </Typography>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>受験日時</TableCell>
                        <TableCell>パターン</TableCell>
                        <TableCell align="center">得点</TableCell>
                        <TableCell align="center">正解率</TableCell>
                        <TableCell align="center">合否</TableCell>
                        <TableCell align="center">所要時間</TableCell>
                        <TableCell align="center">詳細</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {results.map((result) => {
                        const date = new Date(result.completedAt);
                        const formattedDate = `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

                        return (
                          <TableRow key={result.sessionId} hover>
                            <TableCell>{formattedDate}</TableCell>
                            <TableCell>{result.patternId.replace('grade', '').replace('pattern', 'パターン')}</TableCell>
                            <TableCell align="center">
                              <Typography fontWeight={600} color="secondary">
                                {Math.round(result.score)}点
                              </Typography>
                            </TableCell>
                            <TableCell align="center">
                              <Typography fontWeight={600} color="primary">
                                {Math.round(result.accuracy)}%
                              </Typography>
                            </TableCell>
                            <TableCell align="center">
                              <Chip
                                label={result.isPassed ? '合格' : '不合格'}
                                color={result.isPassed ? 'success' : 'error'}
                                size="small"
                              />
                            </TableCell>
                            <TableCell align="center">{result.timeSpent}分</TableCell>
                            <TableCell align="center">
                              <IconButton
                                size="small"
                                color="primary"
                                onClick={() => handleViewResult(result.sessionId)}
                              >
                                <VisibilityIcon />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </>
          )}
        </Container>
      </Box>
    </>
  );
}
