import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test/renderWithProviders';
import BasketPage from '../BasketPage';

describe('BasketPage', () => {
  it('renders the basket heading', () => {
    // Auth is left null so useBasketQuery has enabled: false,
    // which skips the loading state and renders the empty basket UI.
    renderWithProviders(<BasketPage />);

    expect(screen.getByRole('heading', { name: /your basket/i })).toBeInTheDocument();
  });
});
