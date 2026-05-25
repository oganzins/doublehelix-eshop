// frontend/src/features/checkout/CheckoutPage.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Grid2 as Grid,
  CircularProgress,
  Alert,
} from '@mui/material';
import { useCheckoutMutation } from './useCheckoutMutation';

interface FormValues {
  fullName: string;
  line1: string;
  line2: string;
  city: string;
  postcode: string;
  country: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  line1: '',
  line2: '',
  city: '',
  postcode: '',
  country: 'United Kingdom',
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const checkout = useCheckoutMutation();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});

  const update = (field: keyof FormValues) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  const touch = (field: keyof FormValues) => () =>
    setTouched((t) => ({ ...t, [field]: true }));

  const required: Array<keyof FormValues> = ['fullName', 'line1', 'city', 'postcode', 'country'];
  const errors: Partial<Record<keyof FormValues, string>> = {};
  for (const field of required) {
    if (!values[field].trim()) errors[field] = 'Required';
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Touch all required fields to show validation errors
    const allTouched: Partial<Record<keyof FormValues, boolean>> = {};
    for (const field of required) allTouched[field] = true;
    setTouched(allTouched);

    if (Object.keys(errors).length > 0) return;

    checkout.mutate(
      {
        fullName: values.fullName,
        line1: values.line1,
        line2: values.line2 || null,
        city: values.city,
        postcode: values.postcode,
        country: values.country,
      },
      {
        onSuccess: ({ orderId, referenceNumber }) => {
          navigate('/order-confirmation', {
            state: { orderId, referenceNumber },
            replace: true,
          });
        },
      },
    );
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>

      {checkout.isError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Order failed. Please try again.
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Grid container spacing={2}>
          <Grid size={12}>
            <TextField
              label="Full Name"
              fullWidth
              required
              value={values.fullName}
              onChange={update('fullName')}
              onBlur={touch('fullName')}
              error={touched.fullName && !!errors.fullName}
              helperText={touched.fullName ? errors.fullName : undefined}
            />
          </Grid>
          <Grid size={12}>
            <TextField
              label="Address Line 1"
              fullWidth
              required
              value={values.line1}
              onChange={update('line1')}
              onBlur={touch('line1')}
              error={touched.line1 && !!errors.line1}
              helperText={touched.line1 ? errors.line1 : undefined}
            />
          </Grid>
          <Grid size={12}>
            <TextField
              label="Address Line 2 (optional)"
              fullWidth
              value={values.line2}
              onChange={update('line2')}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="City"
              fullWidth
              required
              value={values.city}
              onChange={update('city')}
              onBlur={touch('city')}
              error={touched.city && !!errors.city}
              helperText={touched.city ? errors.city : undefined}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Postcode"
              fullWidth
              required
              value={values.postcode}
              onChange={update('postcode')}
              onBlur={touch('postcode')}
              error={touched.postcode && !!errors.postcode}
              helperText={touched.postcode ? errors.postcode : undefined}
            />
          </Grid>
          <Grid size={12}>
            <TextField
              label="Country"
              fullWidth
              required
              value={values.country}
              onChange={update('country')}
              onBlur={touch('country')}
              error={touched.country && !!errors.country}
              helperText={touched.country ? errors.country : undefined}
            />
          </Grid>
          <Grid size={12}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={checkout.isPending}
              startIcon={
                checkout.isPending ? <CircularProgress size={16} color="inherit" /> : undefined
              }
            >
              Place Order
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
