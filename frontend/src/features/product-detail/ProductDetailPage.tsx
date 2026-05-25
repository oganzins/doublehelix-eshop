// frontend/src/features/product-detail/ProductDetailPage.tsx
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  TextField,
} from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { useAtomValue, useSetAtom } from 'jotai';
import { authAtom } from '../auth/authAtom';
import { basketDrawerOpenAtom } from '../basket/basketAtom';
import { useProductQuery } from './useProductQuery';
import { useAddToBasket } from '../basket/useBasketMutations';
import { StockBadge, PriceDisplay } from '../../components';
import { StockStatus } from '../../lib/types';

export default function ProductDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const auth = useAtomValue(authAtom);
  const setDrawerOpen = useSetAtom(basketDrawerOpenAtom);
  const { data: product, isLoading, isError } = useProductQuery(id);
  const addToBasket = useAddToBasket();
  const [qty, setQty] = useState(1);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={8}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !product) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">Product not found.</Alert>
      </Container>
    );
  }

  const handleAdd = () => {
    if (!auth) {
      navigate('/login');
      return;
    }
    addToBasket.mutate(
      { productId: product.id.value, quantity: qty },
      { onSuccess: () => setDrawerOpen(true) },
    );
  };

  const outOfStock = product.stockStatus === StockStatus.OutOfStock;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box
        component="img"
        src={product.imageUrl}
        alt={product.name}
        sx={{ width: '100%', maxHeight: 360, objectFit: 'cover', borderRadius: 2, mb: 3 }}
      />
      <Typography variant="h4" gutterBottom>
        {product.name}
      </Typography>
      <Box display="flex" alignItems="center" gap={2} mb={2}>
        <PriceDisplay price={product.price} variant="h5" />
        <StockBadge stockStatus={product.stockStatus} />
      </Box>
      <Typography variant="body1" color="text.secondary" mb={3}>
        {product.description}
      </Typography>

      <Box display="flex" alignItems="center" gap={2}>
        <TextField
          type="number"
          label="Qty"
          value={qty}
          onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
          inputProps={{ min: 1, max: 99 }}
          sx={{ width: 80 }}
          disabled={outOfStock}
        />
        <Button
          variant="contained"
          size="large"
          startIcon={<ShoppingCart />}
          onClick={handleAdd}
          disabled={outOfStock || addToBasket.isPending}
        >
          {outOfStock ? 'Out of Stock' : 'Add to Basket'}
        </Button>
      </Box>
    </Container>
  );
}
