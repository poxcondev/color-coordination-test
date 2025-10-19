import { Box, Container, Typography, Card, CardContent, CardActionArea, Chip, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import BarChartIcon from '@mui/icons-material/BarChart';
import type { Grade } from '../types';
import { Header } from '../components/common';

interface GradeOption {
  grade: Grade;
  title: string;
  description: string;
  questionCount: number;
  timeLimit: number;
  color: string;
}

const gradeOptions: GradeOption[] = [
  {
    grade: 3,
    title: '3級',
    description: '色彩の基礎知識を学びたい方向け',
    questionCount: 30,
    timeLimit: 70,
    color: '#10b981',
  },
  {
    grade: 2,
    title: '2級',
    description: '実践的な色彩活用能力を身につけたい方向け',
    questionCount: 30,
    timeLimit: 80,
    color: '#3b82f6',
  },
  {
    grade: 1,
    title: '1級',
    description: '色彩のプロフェッショナルを目指す方向け',
    questionCount: 30,
    timeLimit: 90,
    color: '#ec4899',
  },
];

export default function Home() {
  const navigate = useNavigate();

  const handleGradeSelect = (grade: Grade) => {
    navigate(`/grade/${grade}`);
  };

  return (
    <>
      <Header showHomeButton={false} />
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
            色彩検定 模擬試験
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255,255,255,0.9)',
              fontWeight: 400,
            }}
          >
            受験する級を選択してください
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 4,
          }}
        >
          {gradeOptions.map((option) => (
            <Card
              key={option.grade}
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
                onClick={() => handleGradeSelect(option.grade)}
                sx={{ height: '100%', p: 2 }}
              >
                <CardContent>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      mb: 2,
                    }}
                  >
                    <Typography
                      variant="h3"
                      component="h2"
                      sx={{
                        fontWeight: 700,
                        color: option.color,
                      }}
                    >
                      {option.title}
                    </Typography>
                    <Chip
                      label="5パターン"
                      size="small"
                      sx={{
                        bgcolor: option.color,
                        color: 'white',
                        fontWeight: 600,
                      }}
                    />
                  </Box>

                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ mb: 3, minHeight: 48 }}
                  >
                    {option.description}
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        問題数:
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {option.questionCount}問
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        制限時間:
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {option.timeLimit}分
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Box>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 2 }}>
            各級5パターンの模擬試験をご用意しています
          </Typography>
          <Button
            variant="outlined"
            startIcon={<BarChartIcon />}
            onClick={() => navigate('/statistics')}
            sx={{
              color: 'white',
              borderColor: 'rgba(255,255,255,0.5)',
              '&:hover': {
                borderColor: 'white',
                bgcolor: 'rgba(255,255,255,0.1)',
              },
            }}
          >
            統計を見る
          </Button>
        </Box>
      </Container>
    </Box>
    </>
  );
}
