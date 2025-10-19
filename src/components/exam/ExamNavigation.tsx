import { Box, Button, Paper, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';

interface ExamNavigationProps {
  currentQuestion: number;
  totalQuestions: number;
  onPrevious: () => void;
  onNext: () => void;
  onComplete: () => void;
  canGoBack: boolean;
  canGoNext: boolean;
  isLastQuestion: boolean;
}

export default function ExamNavigation({
  currentQuestion,
  totalQuestions,
  onPrevious,
  onNext,
  onComplete,
  canGoBack,
  canGoNext,
  isLastQuestion,
}: ExamNavigationProps) {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        flexWrap: 'wrap',
      }}
    >
      <Button
        variant="outlined"
        startIcon={<ArrowBackIcon />}
        onClick={onPrevious}
        disabled={!canGoBack}
        sx={{ minWidth: 120 }}
      >
        前の問題
      </Button>

      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          問題
        </Typography>
        <Typography variant="h6" fontWeight={700}>
          {currentQuestion} / {totalQuestions}
        </Typography>
      </Box>

      {isLastQuestion ? (
        <Button
          variant="contained"
          color="success"
          startIcon={<AssignmentTurnedInIcon />}
          onClick={onComplete}
          sx={{ minWidth: 120 }}
        >
          試験を完了
        </Button>
      ) : (
        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          onClick={onNext}
          disabled={!canGoNext}
          sx={{ minWidth: 120 }}
        >
          次の問題
        </Button>
      )}
    </Paper>
  );
}
