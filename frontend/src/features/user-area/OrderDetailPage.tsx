// frontend/src/features/user-area/OrderDetailPage.tsx
import { useParams, useNavigate } from 'react-router-dom';
import {
  Typography,
  Box,
  Paper,
  Divider,
  Button,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText,
  Grid2 as Grid,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useOrderDetailQuery } from './useOrdersQuery';
import { OrderStatusBadge, PriceDisplay } from '../../components';

export default function OrderDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: order, isLoading, isError } = useOrderDetailQuery(id);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !order) {
    return (
      <Box>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/user/orders')}
          sx={{ mb: 2 }}
        >
          Back to Orders
        </Button>
        <Alert severity="error">Order not found.</Alert>
      </Box>
    );
  }

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/user/orders')}
        sx={{ mb: 2 }}
      >
        Back to Orders
      </Button>

      <Typography variant="h5" gutterBottom>
        Order {order.referenceNumber}
      </Typography>

      <Box display="flex" alignItems="center" gap={1} mb={3}>
        <OrderStatusBadge status={order.status} />
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" mb={1}>
              Delivery Address
            </Typography>
            <Typography>{order.deliveryAddress.fullName}</Typography>
            <Typography>{order.deliveryAddress.line1}</Typography>
            {order.deliveryAddress.line2 && (
              <Typography>{order.deliveryAddress.line2}</Typography>
            )}
            <Typography>{order.deliveryAddress.city}</Typography>
            <Typography>{order.deliveryAddress.postcode}</Typography>
            <Typography>{order.deliveryAddress.country}</Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" mb={1}>
              Items
            </Typography>
            <List disablePadding dense>
              {order.items.map((item) => (
                <ListItem key={item.productId} disableGutters>
                  <ListItemText
                    primary={item.productName}
                    secondary={`Qty: ${item.quantity}`}
                  />
                  <PriceDisplay price={item.subtotal} />
                </ListItem>
              ))}
            </List>
            <Divider sx={{ my: 1 }} />
            <Box display="flex" justifyContent="space-between">
              <Typography fontWeight="bold">Total</Typography>
              <PriceDisplay price={order.total} variant="subtitle1" />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
