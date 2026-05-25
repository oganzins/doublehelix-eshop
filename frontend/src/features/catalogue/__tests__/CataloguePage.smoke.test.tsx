import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test/renderWithProviders';
import CataloguePage from '../CataloguePage';

describe('CataloguePage', () => {
  it('renders the catalogue heading', () => {
    renderWithProviders(<CataloguePage />);

    expect(screen.getByRole('heading', { name: /catalogue/i })).toBeInTheDocument();
  });
});
