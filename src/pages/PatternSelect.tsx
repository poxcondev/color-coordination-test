import { Box, Container, Typography, Card, CardContent, CardActionArea } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import type { Grade } from '../types';
import { Header } from '../components/common';

interface PatternOption {
  id: string;
  title: string;
  description: string;
}

const patterns: PatternOption[] = [
  { id: '1', title: '第1回', description: '基礎から応用まで幅広く出題' },
  { id: '2', title: '第2回', description: '実践的な問題を中心に構成' },
  { id: '3', title: '第3回', description: '頻出問題を厳選して収録' },
  { id: '4', title: '第4回', description: '応用力を試す難問に挑戦' },
  { id: '5', title: '第5回', description: '総合的な理解度を確認' },
];

export default function PatternSelect() {
  const navigate = useNavigate();
  const { grade } = useParams<{ grade: string }>();

  const gradeNumber = parseInt(grade || '3', 10) as Grade;

  const handlePatternSelect = (patternId: string) => {
    navigate(`/exam/${grade}/${patternId}`);
  };

  const getGradeColor = (grade: Grade): string => {
    switch (grade) {
      case 3:
        return '#10b981';
      case 2:
        return '#3b82f6';
      case 1:
        return '#ec4899';
      default:
        return '#6366f1';
    }
  };

  return (
    <>
      <Header title={`${gradeNumber}級 模擬試験`} />
      <Box
        sx={{
          minHeight: 'calc(100vh - 64px)',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          py: 8,
        }}
      >
        <Container maxWidth="lg">

        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              color: 'white',
              fontWeight: 700,
              mb: 2,
              textShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}
          >
            {gradeNumber}級 模擬試験
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255,255,255,0.9)',
              fontWeight: 400,
            }}
          >
            受験するパターンを選択してください
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {patterns.map((pattern, index) => (
            <Card
              key={pattern.id}
              sx={{
                height: '100%',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                },
              }}
            >
              <CardActionArea
                onClick={() => handlePatternSelect(pattern.id)}
                sx={{ height: '100%', p: 2 }}
              >
                <CardContent>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      bgcolor: getGradeColor(gradeNumber),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2,
                    }}
                  >
                    <Typography
                      variant="h5"
                      sx={{
                        color: 'white',
                        fontWeight: 700,
                      }}
                    >
                      {index + 1}
                    </Typography>
                  </Box>

                  <Typography
                    variant="h5"
                    component="h2"
                    sx={{
                      fontWeight: 600,
                      mb: 1,
                    }}
                  >
                    {pattern.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    {pattern.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Box>
        </Container>
      </Box>
    </>
  );
}
