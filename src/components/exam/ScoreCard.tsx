import { Box, Paper, Typography, Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

interface ScoreCardProps {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  isPassed: boolean;
}

export default function ScoreCard({ score, totalQuestions, correctAnswers, isPassed }: ScoreCardProps) {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 4,
        textAlign: 'center',
        background: isPassed
          ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        color: 'white',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 2 }}>
        {isPassed ? (
          <CheckCircleIcon sx={{ fontSize: 48 }} />
        ) : (
          <CancelIcon sx={{ fontSize: 48 }} />
        )}
        <Typography variant="h3" fontWeight={700}>
          {isPassed ? '合格' : '不合格'}
        </Typography>
      </Box>

      <Typography variant="h1" fontWeight={700} sx={{ mb: 2 }}>
        {Math.round(score)}点
      </Typography>

      <Box sx={{ display: 'flex', gap: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Box>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            正解数
          </Typography>
          <Typography variant="h5" fontWeight={600}>
            {correctAnswers} / {totalQuestions}
          </Typography>
        </Box>
        <Box>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            正解率
          </Typography>
          <Typography variant="h5" fontWeight={600}>
            {Math.round((correctAnswers / totalQuestions) * 100)}%
          </Typography>
        </Box>
      </Box>

      <Chip
        label={isPassed ? '合格基準: 70点以上' : '合格には70点以上必要です'}
        sx={{
          mt: 3,
          bgcolor: 'rgba(255,255,255,0.2)',
          color: 'white',
          fontWeight: 600,
        }}
      />
    </Paper>
  );
}
