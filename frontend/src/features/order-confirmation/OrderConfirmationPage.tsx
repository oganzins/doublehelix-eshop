// frontend/src/features/order-confirmation/OrderConfirmationPage.tsx
import { useEffect } from 'react';
import { useLocation, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
  Alert,
  Divider,
} from '@mui/material';
import { CheckCircleOutline } from '@mui/icons-material';

interface ConfirmationState {
  orderId: string;
  referenceNumber: string;
}

export default function OrderConfirmationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as ConfirmationState | null;

  useEffect(() => {
    if (!state?.orderId) {
      navigate('/catalogue', { replace: true });
    }
  }, [state, navigate]);

  if (!state?.orderId) return null;

  return (
    <Container maxWidth="sm" sx={{ py: 6, textAlign: 'center' }}>
      <CheckCircleOutline color="success" sx={{ fontSize: 80, mb: 2 }} />
      <Typography variant="h4" gutterBottom>
        Order Placed!
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={3}>
        Thank you for your order. Your reference number is:
      </Typography>
      <Alert severity="success" sx={{ mb: 3, fontSize: '1.1rem', fontWeight: 'bold' }}>
        {state.referenceNumber}
      </Alert>
      <Divider sx={{ mb: 3 }} />
      <Box display="flex" gap={2} justifyContent="center">
        <Button
          variant="contained"
          component={RouterLink}
          to={`/user/orders/${state.orderId}`}
        >
          View Order
        </Button>
        <Button variant="outlined" component={RouterLink} to="/catalogue">
          Continue Shopping
        </Button>
      </Box>
    </Container>
  );
}
