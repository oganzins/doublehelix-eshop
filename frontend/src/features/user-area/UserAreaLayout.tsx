// frontend/src/features/user-area/UserAreaLayout.tsx
import { NavLink, Outlet } from 'react-router-dom';
import {
  Container,
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
  Divider,
} from '@mui/material';
import { Person, ShoppingBag } from '@mui/icons-material';

const NAV_ITEMS = [
  { label: 'Profile', to: '/user/profile', icon: <Person /> },
  { label: 'My Orders', to: '/user/orders', icon: <ShoppingBag /> },
];

export default function UserAreaLayout() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        My Account
      </Typography>
      <Box display="flex" gap={3} alignItems="flex-start">
        <Paper sx={{ minWidth: 200 }}>
          <List disablePadding>
            {NAV_ITEMS.map((item, i) => (
              <Box key={item.to}>
                {i > 0 && <Divider />}
                <ListItemButton
                  component={NavLink}
                  to={item.to}
                  end={item.to === '/user/profile'}
                  sx={{
                    '&.active': { backgroundColor: 'action.selected', fontWeight: 'bold' },
                  }}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </Box>
            ))}
          </List>
        </Paper>

        <Box flex={1}>
          <Outlet />
        </Box>
      </Box>
    </Container>
  );
}
