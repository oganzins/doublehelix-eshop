// frontend/src/features/basket/BasketPage.tsx
import {
  Container,
  Typography,
  Box,
  Button,
  CircularProgress,
  Alert,
  Divider,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useBasketQuery } from './useBasketQuery';
import { useUpdateQuantity, useRemoveFromBasket } from './useBasketMutations';
import { PriceDisplay } from '../../components';
import { BasketLineItem } from './BasketLineItem';

export default function BasketPage() {
  const navigate = useNavigate();
  const { data: basket, isLoading, isError } = useBasketQuery();
  const updateQty = useUpdateQuantity();
  const remove = useRemoveFromBasket();

  const items = basket?.items ?? [];
  const total = basket?.total ?? 0;

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={8}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">Failed to load basket.</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Your Basket
      </Typography>

      {items.length === 0 ? (
        <Box py={4} textAlign="center">
          <Typography color="text.secondary" mb={2}>
            Your basket is empty.
          </Typography>
          <Button variant="outlined" onClick={() => navigate('/catalogue')}>
            Browse Catalogue
          </Button>
        </Box>
      ) : (
        <>
          <Stack divider={<Divider />}>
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
          <Box
            display="flex"
            justifyContent="flex-end"
            alignItems="center"
            gap={3}
            mt={3}
          >
            <Box>
              <Typography variant="subtitle1" display="inline" mr={1}>
                Total:
              </Typography>
              <PriceDisplay price={total} variant="h6" component="span" />
            </Box>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </Button>
          </Box>
        </>
      )}
    </Container>
  );
}
