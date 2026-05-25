import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import Layout from '../components/Layout';
import LoginPage from '../features/auth/LoginPage';
import ProtectedRoute from '../features/auth/ProtectedRoute';
import CataloguePage from '../features/catalogue/CataloguePage';
import ProductDetailPage from '../features/product-detail/ProductDetailPage';
import BasketPage from '../features/basket/BasketPage';
import CheckoutPage from '../features/checkout/CheckoutPage';
import OrderConfirmationPage from '../features/order-confirmation/OrderConfirmationPage';
import UserAreaLayout from '../features/user-area/UserAreaLayout';
import ProfilePage from '../features/user-area/ProfilePage';
import OrderHistoryPage from '../features/user-area/OrderHistoryPage';
import OrderDetailPage from '../features/user-area/OrderDetailPage';

function NotFoundPage() {
  return (
    <Box sx={{ textAlign: 'center', mt: 8 }}>
      <Typography variant="h4">404 — Page Not Found</Typography>
      <Typography variant="body1" sx={{ mt: 1 }}>
        The page you are looking for does not exist.
      </Typography>
    </Box>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      // Root redirect
      { index: true, element: <Navigate to="/catalogue" replace /> },
      // Public routes
      { path: 'login', element: <LoginPage /> },
      { path: 'catalogue', element: <CataloguePage /> },
      { path: 'products/:id', element: <ProductDetailPage /> },
      // Protected routes — redirect to /login if unauthenticated
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'basket', element: <BasketPage /> },
          { path: 'checkout', element: <CheckoutPage /> },
          { path: 'order-confirmation', element: <OrderConfirmationPage /> },
          {
            path: 'user',
            element: <UserAreaLayout />,
            children: [
              { index: true, element: <Navigate to="profile" replace /> },
              { path: 'profile', element: <ProfilePage /> },
              { path: 'orders', element: <OrderHistoryPage /> },
              { path: 'orders/:id', element: <OrderDetailPage /> },
            ],
          },
        ],
      },
      // 404 catch-all
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
