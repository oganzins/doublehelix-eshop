// frontend/src/features/basket/useBasketQuery.ts
import { useQuery } from '@tanstack/react-query';
import { BasketApi } from '../../api';
import { createAuthConfig } from '../../api/apiClient';
import { useAtomValue } from 'jotai';
import { authAtom } from '../auth/authAtom';
import type { ApiBasket } from '../../lib/types';

export function useBasketQuery() {
  const auth = useAtomValue(authAtom);
  return useQuery<ApiBasket>({
    queryKey: ['basket'],
    queryFn: async () => {
      const api = new BasketApi(createAuthConfig(auth!.token));
      const response = await api.basketGetRaw();
      return response.raw.json() as Promise<ApiBasket>;
    },
    enabled: auth !== null,
  });
}
