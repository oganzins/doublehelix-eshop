// frontend/src/components/StockBadge.tsx
import { Chip } from '@mui/material';

interface StockBadgeProps {
  stockStatus: 0 | 1; // StockStatus: InStock=0, OutOfStock=1
}

export default function StockBadge({ stockStatus }: StockBadgeProps) {
  return stockStatus === 0 ? (
    <Chip label="In Stock" color="success" size="small" />
  ) : (
    <Chip label="Out of Stock" color="default" size="small" />
  );
}
