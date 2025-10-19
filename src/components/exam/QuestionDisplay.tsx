import { Box, Paper, Typography, Radio, RadioGroup, FormControlLabel, FormControl, Chip } from '@mui/material';
import type { Question } from '../../types';

interface QuestionDisplayProps {
  question: Question;
  selectedAnswer: number | null;
  onAnswerChange: (answer: number) => void;
}

export default function QuestionDisplay({ question, selectedAnswer, onAnswerChange }: QuestionDisplayProps) {
  return (
    <Paper
      elevation={2}
      sx={{
        p: { xs: 2, md: 4 },
        minHeight: 400,
      }}
    >
      {/* Question Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Typography variant="h5" fontWeight={700} color="primary">
          問題 {question.questionNumber}
        </Typography>
        <Chip label={question.category} size="small" color="secondary" />
      </Box>

      {/* Question Text */}
      <Typography
        variant="body1"
        sx={{
          mb: 3,
          lineHeight: 1.8,
          fontSize: { xs: '0.95rem', md: '1.1rem' },
        }}
      >
        {question.questionText}
      </Typography>

      {/* Question Image (if exists) */}
      {question.image && (
        <Box
          sx={{
            mb: 3,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Box
            component="img"
            src={question.image}
            alt={`問題${question.questionNumber}の画像`}
            sx={{
              maxWidth: '100%',
              maxHeight: 300,
              borderRadius: 2,
              boxShadow: 2,
            }}
          />
        </Box>
      )}

      {/* Answer Options */}
      <FormControl component="fieldset" fullWidth>
        <RadioGroup
          value={selectedAnswer !== null ? selectedAnswer : ''}
          onChange={(e) => onAnswerChange(parseInt(e.target.value, 10))}
        >
          {question.options.map((option, index) => (
            <FormControlLabel
              key={index}
              value={index}
              control={<Radio />}
              label={
                <Typography variant="body1" sx={{ py: 0.5 }}>
                  {index + 1}. {option}
                </Typography>
              }
              sx={{
                mb: 1,
                p: 2,
                border: '2px solid',
                borderColor: selectedAnswer === index ? 'primary.main' : 'divider',
                borderRadius: 2,
                transition: 'all 0.2s',
                '&:hover': {
                  borderColor: 'primary.main',
                  bgcolor: 'action.hover',
                },
                ...(selectedAnswer === index && {
                  bgcolor: 'primary.50',
                }),
              }}
            />
          ))}
        </RadioGroup>
      </FormControl>
    </Paper>
  );
}
