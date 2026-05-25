// frontend/src/features/basket/BasketDrawer.tsx
import {
  Drawer,
  Box,
  Typography,
  Divider,
  Button,
  IconButton,
  Stack,
  CircularProgress,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import { useAtom } from 'jotai';
import { useNavigate } from 'react-router-dom';
import { basketDrawerOpenAtom } from './basketAtom';
import { useBasketQuery } from './useBasketQuery';
import { useUpdateQuantity, useRemoveFromBasket } from './useBasketMutations';
import { PriceDisplay } from '../../components';
import { BasketLineItem } from './BasketLineItem';

export function BasketDrawer() {
  const [open, setOpen] = useAtom(basketDrawerOpenAtom);
  const navigate = useNavigate();
  const { data: basket, isLoading } = useBasketQuery();
  const updateQty = useUpdateQuantity();
  const remove = useRemoveFromBasket();

  const items = basket?.items ?? [];
  const total = basket?.total ?? 0;

  const handleClose = () => {
    (document.activeElement as HTMLElement | null)?.blur();
    setOpen(false);
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={handleClose}
      sx={{ '& .MuiDrawer-paper': { width: 360 } }}
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        px={2}
        py={1.5}
      >
        <Typography variant="h6">Your Basket</Typography>
        <IconButton onClick={handleClose}>
          <Close />
        </IconButton>
      </Box>
      <Divider />

      {isLoading && (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      )}

      {!isLoading && items.length === 0 && (
        <Box px={2} py={4} textAlign="center">
          <Typography color="text.secondary">Your basket is empty.</Typography>
        </Box>
      )}

      {!isLoading && items.length > 0 && (
        <Stack divider={<Divider />} sx={{ flex: 1, overflowY: 'auto', px: 2 }}>
          {items.map((item) => (
            <BasketLineItem
              key={item.productId}
              item={item}
              onUpdateQty={(newQty) =>
                updateQty.mutate({ productId: item.productId, newQuantity: newQty })
              }
              onRemove={() => remove.mutate(item.productId)}
            />
          ))}
        </Stack>
      )}

      {items.length > 0 && (
        <Box px={2} py={2} borderTop={1} borderColor="divider">
          <Box display="flex" justifyContent="space-between" mb={2}>
            <Typography variant="subtitle1">Total</Typography>
            <PriceDisplay price={total} />
          </Box>
          <Button
            variant="contained"
            fullWidth
            onClick={() => {
              setOpen(false);
              navigate('/checkout');
            }}
          >
            Checkout
          </Button>
        </Box>
      )}
    </Drawer>
  );
}
