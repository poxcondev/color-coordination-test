import { Box, Paper, Typography, LinearProgress } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useEffect, useState } from 'react';

interface ExamTimerProps {
  totalMinutes: number;
  onTimeUp?: () => void;
}

export default function ExamTimer({ totalMinutes, onTimeUp }: ExamTimerProps) {
  const [remainingSeconds, setRemainingSeconds] = useState(totalMinutes * 60);
  const totalSeconds = totalMinutes * 60;

  // totalMinutesが変わったらタイマーをリセット
  useEffect(() => {
    setRemainingSeconds(totalMinutes * 60);
  }, [totalMinutes]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeUp?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onTimeUp]);

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const progress = (remainingSeconds / totalSeconds) * 100;

  const isWarning = remainingSeconds < 600; // 10分以内
  const isCritical = remainingSeconds < 300; // 5分以内

  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        bgcolor: isCritical ? 'error.50' : isWarning ? 'warning.50' : 'background.paper',
        transition: 'background-color 0.3s',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <AccessTimeIcon
          sx={{
            color: isCritical ? 'error.main' : isWarning ? 'warning.main' : 'primary.main',
          }}
        />
        <Typography variant="body2" color="text.secondary">
          残り時間
        </Typography>
      </Box>

      <Typography
        variant="h4"
        fontWeight={700}
        sx={{
          mb: 1,
          color: isCritical ? 'error.main' : isWarning ? 'warning.main' : 'primary.main',
        }}
      >
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </Typography>

      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 8,
          borderRadius: 4,
          bgcolor: 'divider',
          '& .MuiLinearProgress-bar': {
            bgcolor: isCritical ? 'error.main' : isWarning ? 'warning.main' : 'primary.main',
          },
        }}
      />

      {isCritical && (
        <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
          残り時間が少なくなっています！
        </Typography>
      )}
    </Paper>
  );
}
