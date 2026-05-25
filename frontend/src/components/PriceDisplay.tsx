// frontend/src/components/PriceDisplay.tsx
import type React from 'react';
import { Typography, type TypographyProps } from '@mui/material';

/**
 * Formats a price number as GBP currency string, e.g. £1,299.99
 * Export this function for use in template/string contexts (e.g., basket totals).
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(price);
}

interface PriceDisplayProps {
  price: number;
  variant?: TypographyProps['variant'];
  component?: React.ElementType;
}

/**
 * Renders a price as a Typography element.
 * Use formatPrice() directly when you need the string in a non-JSX context.
 */
export default function PriceDisplay({ price, variant = 'body1', component }: PriceDisplayProps) {
  return (
    <Typography variant={variant} fontWeight="bold" component={component ?? 'p'}>
      {formatPrice(price)}
    </Typography>
  );
}
