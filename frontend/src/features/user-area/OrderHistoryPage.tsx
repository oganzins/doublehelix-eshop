// frontend/src/features/user-area/OrderHistoryPage.tsx
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Box,
  List,
  ListItemButton,
  ListItemText,
  CircularProgress,
  Alert,
  Divider,
} from '@mui/material';
import { useOrdersQuery } from './useOrdersQuery';
import { OrderStatusBadge, PriceDisplay } from '../../components';

export default function OrderHistoryPage() {
  const navigate = useNavigate();
  const { data: orders, isLoading, isError } = useOrdersQuery();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return <Alert severity="error">Failed to load orders.</Alert>;
  }

  if (!orders || orders.length === 0) {
    return (
      <Box>
        <Typography variant="h5" gutterBottom>
          My Orders
        </Typography>
        <Typography color="text.secondary">
          You haven&apos;t placed any orders yet.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        My Orders
      </Typography>
      <List disablePadding>
        {orders.map((order, i) => (
          <Box key={order.id.value}>
            {i > 0 && <Divider />}
            <ListItemButton
              onClick={() => navigate(`/user/orders/${order.id.value}`)}
              sx={{ py: 2 }}
            >
              <ListItemText
                primary={
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {order.referenceNumber}
                    </Typography>
                    <OrderStatusBadge status={order.status} />
                  </Box>
                }
                secondary={
                  <Box display="flex" alignItems="center" gap={2} mt={0.5}>
                    <Typography variant="body2" color="text.secondary">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </Typography>
                    <PriceDisplay price={order.total} variant="body2" />
                  </Box>
                }
              />
            </ListItemButton>
          </Box>
        ))}
      </List>
    </Box>
  );
}
