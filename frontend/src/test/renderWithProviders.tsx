import type { ReactElement, ReactNode } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'jotai';
import { useHydrateAtoms } from 'jotai/utils';
import { ThemeProvider } from '@mui/material/styles';
import { MemoryRouter } from 'react-router-dom';
import type { WritableAtom } from 'jotai';
import theme from '../app/theme';

type AtomEntry<V> = readonly [WritableAtom<V, [V], void>, V];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyAtomEntry = AtomEntry<any>;

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

interface HydrateAtomsProps {
  initialValues: AnyAtomEntry[];
  children: ReactNode;
}

function HydrateAtoms({ initialValues, children }: HydrateAtomsProps) {
  useHydrateAtoms(initialValues);
  return children;
}

interface ProviderOptions extends RenderOptions {
  route?: string;
  atomValues?: AnyAtomEntry[];
}

export function renderWithProviders(
  ui: ReactElement,
  { route = '/', atomValues = [], ...options }: ProviderOptions = {},
) {
  const queryClient = createTestQueryClient();
  return render(ui, {
    wrapper: ({ children }) => (
      <Provider>
        <HydrateAtoms initialValues={atomValues}>
          <ThemeProvider theme={theme}>
            <QueryClientProvider client={queryClient}>
              <MemoryRouter initialEntries={[route]}>
                {children}
              </MemoryRouter>
            </QueryClientProvider>
          </ThemeProvider>
        </HydrateAtoms>
      </Provider>
    ),
    ...options,
  });
}
