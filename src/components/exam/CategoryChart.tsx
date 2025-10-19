import { Box, Paper, Typography } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { CategoryScore } from '../../types';

interface CategoryChartProps {
  categoryScores: CategoryScore[];
}

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6', '#ef4444'];

export default function CategoryChart({ categoryScores }: CategoryChartProps) {
  const data = categoryScores.map((cs) => ({
    category: cs.category,
    accuracy: Math.round(cs.accuracy),
    correctAnswers: cs.correctAnswers,
    totalQuestions: cs.totalQuestions,
  }));

  // 正解率でソートして得意分野と苦手分野を特定
  const sortedByAccuracy = [...categoryScores].sort((a, b) => b.accuracy - a.accuracy);

  // 70%以下は全て苦手分野、70%超えは得意分野
  const WEAK_THRESHOLD = 70;

  // 得意分野: 70%超え
  const bestCategories = sortedByAccuracy.filter(cs => cs.accuracy > WEAK_THRESHOLD);

  // 苦手分野: 70%以下
  const worstCategories = sortedByAccuracy.filter(cs => cs.accuracy <= WEAK_THRESHOLD);

  return (
    <Paper elevation={2} sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom fontWeight={600}>
        カテゴリー別正解率
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        各カテゴリーの得意・不得意を確認できます
      </Typography>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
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
                      正解率: {data.accuracy}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {data.correctAnswers} / {data.totalQuestions} 問正解
                    </Typography>
                  </Box>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="accuracy" name="正解率 (%)">
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <Box sx={{ mt: 3 }}>
        <Typography variant="body2" fontWeight={600} gutterBottom>
          分析
        </Typography>
        {categoryScores.length > 0 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {/* 得意分野（70%超え） */}
            {bestCategories.length > 0 && (
              <Box>
                <Typography variant="body2" color="success.main" fontWeight={600}>
                  得意分野 (70%超え):
                </Typography>
                <Box sx={{ pl: 2 }}>
                  {bestCategories.map((cat, index) => (
                    <Typography key={index} variant="body2" color="success.main">
                      • {cat.category} ({Math.round(cat.accuracy)}%)
                    </Typography>
                  ))}
                </Box>
              </Box>
            )}

            {/* 苦手分野（70%以下） */}
            {worstCategories.length > 0 && (
              <Box>
                <Typography variant="body2" color="error.main" fontWeight={600}>
                  苦手分野 (70%以下):
                </Typography>
                <Box sx={{ pl: 2 }}>
                  {worstCategories.map((cat, index) => (
                    <Typography key={index} variant="body2" color="error.main">
                      • {cat.category} ({Math.round(cat.accuracy)}%)
                    </Typography>
                  ))}
                </Box>
              </Box>
            )}

            {/* 全てのカテゴリーが70%以下の場合のメッセージ */}
            {bestCategories.length === 0 && worstCategories.length > 0 && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="body2" color="warning.main">
                  全てのカテゴリーで70%以下の正解率です。復習して理解を深めましょう。
                </Typography>
              </Box>
            )}
          </Box>
        )}
      </Box>
    </Paper>
  );
}
