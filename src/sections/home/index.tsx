import { useSelector } from 'react-redux';
import { Box, Typography, Paper, Stack, Chip, useTheme } from '@mui/material';
import { RootState } from 'src/redux/store';
import { CONFIG } from 'src/config-global';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import BadgeIcon from '@mui/icons-material/Badge';

// ----------------------------------------------------------------------

export default function HomeView() {
  const theme = useTheme();
  const userData = useSelector((state: RootState) => state.userInfo.userData);
  const currentTime = new Date().getHours();
  const greeting = currentTime < 12 ? 'Good Morning' : currentTime < 18 ? 'Good Afternoon' : 'Good Evening';

  const formatLastLogin = (lastLogin: string) => {
    if (!lastLogin) return 'Never';
    const date = new Date(lastLogin);
    return date.toLocaleString();
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 2,
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
        }}
      >
        <Typography variant="h3" gutterBottom>
          {greeting}, {userData.email.split('@')[0]}!
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9, mb: 3 }}>
          Welcome to {CONFIG.appName} Dashboard
        </Typography>
      </Paper>

      <Stack spacing={3} sx={{ mt: 3 }}>
        <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
            <PersonIcon color="primary" />
            <Typography variant="h6">User Information</Typography>
          </Stack>
          <Stack spacing={2}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Email
              </Typography>
              <Typography variant="body1">{userData.email}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Roles
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                {userData.roles.map((role) => (
                  <Chip
                    key={role}
                    label={role}
                    color="primary"
                    variant="outlined"
                    icon={<BadgeIcon />}
                  />
                ))}
              </Stack>
            </Box>
          </Stack>
        </Paper>

        <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <AccessTimeIcon color="primary" />
            <Typography variant="h6">Quick Stats</Typography>
          </Stack>
          <Stack spacing={1} sx={{ mt: 1 }}>
            <Typography variant="body2" color="text.secondary">
              User ID: {userData._id}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Last Login: {formatLastLogin(userData.lastLogin)}
            </Typography>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}
