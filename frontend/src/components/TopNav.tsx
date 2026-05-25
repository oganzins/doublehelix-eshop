import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { Link as RouterLink } from 'react-router-dom';
import { useAtomValue, useSetAtom } from 'jotai';
import { authAtom } from '../features/auth/authAtom';
import { basketDrawerOpenAtom } from '../features/basket/basketAtom';
import { useBasketQuery } from '../features/basket/useBasketQuery';
import { BasketDrawer } from '../features/basket/BasketDrawer';

export default function TopNav() {
  const auth = useAtomValue(authAtom);
  const setBasketOpen = useSetAtom(basketDrawerOpenAtom);
  const { data: basket } = useBasketQuery();
  const itemCount = basket?.items.reduce((sum, i) => sum + i.quantity, 0) ?? 0;

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography
              component="span"
              sx={{ fontWeight: 900, fontSize: '1.25rem', letterSpacing: '0.1em', color: 'text.primary' }}
            >
              DOUBLE HELIX
            </Typography>
            <Divider orientation="vertical" flexItem sx={{ my: 0.75 }} />
            <Typography
              component={RouterLink}
              to="/"
              variant="body2"
              sx={{ color: 'text.secondary', textDecoration: 'none' }}
            >
              eShop
            </Typography>
          </Box>
          <Button
            sx={{ color: 'text.secondary', ml: 2 }}
            component={RouterLink}
            to="/catalogue"
          >
            Catalogue
          </Button>
          <Box sx={{ flexGrow: 1 }} />
          <IconButton
            aria-label="shopping cart"
            onClick={() => setBasketOpen(true)}
            sx={{ color: 'text.secondary' }}
          >
            <Badge badgeContent={itemCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
          {auth === null ? (
            <Box display="flex" gap={1} ml={1}>
              <Button sx={{ color: 'text.secondary' }} component={RouterLink} to="/login">
                Login
              </Button>
            </Box>
          ) : (
            <Button
              sx={{ color: 'text.secondary' }}
              component={RouterLink}
              to="/user/profile"
              startIcon={<AccountCircleIcon />}
            >
              {auth.username}
            </Button>
          )}
        </Toolbar>
      </AppBar>
      <BasketDrawer />
    </>
  );
}
