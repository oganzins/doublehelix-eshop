// frontend/src/features/catalogue/ProductCard.tsx
import { Card, CardContent, CardMedia, CardActionArea, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { ApiProduct } from '../../lib/types';
import { StockBadge, PriceDisplay } from '../../components';

interface Props {
  product: ApiProduct;
}

export function ProductCard({ product }: Props) {
  const navigate = useNavigate();
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea onClick={() => navigate(`/products/${product.id.value}`)}>
        <CardMedia
          component="img"
          height="160"
          image={product.imageUrl}
          alt={product.name}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent>
          <Typography variant="h6" noWrap>
            {product.name}
          </Typography>
          <PriceDisplay price={product.price} />
          <Box mt={1}>
            <StockBadge stockStatus={product.stockStatus} />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
