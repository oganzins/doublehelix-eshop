// frontend/src/features/basket/BasketLineItem.tsx
import { Box, Typography, IconButton, TextField } from '@mui/material';
import { Delete } from '@mui/icons-material';
import { PriceDisplay } from '../../components';
import type { ApiBasketItem } from '../../lib/types';

interface Props {
  item: ApiBasketItem;
  onUpdateQty: (newQty: number) => void;
  onRemove: () => void;
}

export function BasketLineItem({ item, onUpdateQty, onRemove }: Props) {
  return (
    <Box py={1.5}>
      <Typography variant="body2" fontWeight="bold" noWrap>
        {item.productName}
      </Typography>
      <Box display="flex" alignItems="center" justifyContent="space-between" mt={1}>
        <TextField
          type="number"
          size="small"
          value={item.quantity}
          onChange={(e) => onUpdateQty(Math.max(1, Number(e.target.value)))}
          inputProps={{ min: 1, max: 99 }}
          sx={{ width: 70 }}
        />
        <PriceDisplay price={item.subtotal} />
        <IconButton size="small" onClick={onRemove}>
          <Delete fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}
