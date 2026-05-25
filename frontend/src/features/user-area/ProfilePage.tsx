// frontend/src/features/user-area/ProfilePage.tsx
import { useNavigate } from 'react-router-dom';
import { Typography, Box, Paper, Button, Divider, Avatar } from '@mui/material';
import { Person, Logout } from '@mui/icons-material';
import { useAtom } from 'jotai';
import { authAtom } from '../auth/authAtom';

export default function ProfilePage() {
  const navigate = useNavigate();
  const [auth, setAuth] = useAtom(authAtom);

  const handleSignOut = () => {
    setAuth(null);
    navigate('/', { replace: true });
  };

  if (!auth) return null;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Profile
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Box display="flex" alignItems="center" gap={2} mb={2}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
            <Person />
          </Avatar>
          <Box>
            <Typography variant="h6">{auth.username}</Typography>
            <Typography variant="body2" color="text.secondary">
              User ID: {auth.userId}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="body2" color="text.secondary" mb={2}>
          Profile editing is not available in this demo.
        </Typography>

        <Button
          variant="outlined"
          color="error"
          startIcon={<Logout />}
          onClick={handleSignOut}
        >
          Sign Out
        </Button>
      </Paper>
    </Box>
  );
}
