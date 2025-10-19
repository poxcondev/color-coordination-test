import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import PaletteIcon from '@mui/icons-material/Palette';

interface HeaderProps {
  title?: string;
  showHomeButton?: boolean;
}

export default function Header({ title = '色彩検定 模擬試験', showHomeButton = true }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: 0,
      }}
    >
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1 }}>
          <PaletteIcon sx={{ fontSize: 28 }} />
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 700,
              letterSpacing: 0.5,
            }}
          >
            {title}
          </Typography>
        </Box>

        {showHomeButton && !isHome && (
          <IconButton
            color="inherit"
            onClick={handleHomeClick}
            sx={{
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            <HomeIcon />
          </IconButton>
        )}
      </Toolbar>
    </AppBar>
  );
}
