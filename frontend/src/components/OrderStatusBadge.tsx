// frontend/src/components/OrderStatusBadge.tsx
import { Chip } from '@mui/material';

const CONFIG: Record<number, { label: string; color: 'info' | 'warning' | 'success' }> = {
  0: { label: 'Processing', color: 'info' },
  1: { label: 'Dispatched', color: 'warning' },
  2: { label: 'Delivered', color: 'success' },
};

interface OrderStatusBadgeProps {
  status: number; // OrderStatus: Processing=0, Dispatched=1, Delivered=2
}

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const config = CONFIG[status] ?? { label: 'Unknown', color: 'info' as const };
  return <Chip label={config.label} color={config.color} size="small" />;
}
