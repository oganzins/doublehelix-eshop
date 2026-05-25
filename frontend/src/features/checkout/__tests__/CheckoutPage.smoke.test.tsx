import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test/renderWithProviders';
import { authAtom } from '../../auth/authAtom';
import CheckoutPage from '../CheckoutPage';

const FAKE_AUTH = { token: 'test-token', userId: 'test-user', username: 'tester' } as const;

describe('CheckoutPage', () => {
  it('renders the checkout heading and place order button', () => {
    renderWithProviders(<CheckoutPage />, {
      atomValues: [[authAtom, FAKE_AUTH]],
    });

    expect(screen.getByRole('heading', { name: /checkout/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /place order/i })).toBeInTheDocument();
  });
});
