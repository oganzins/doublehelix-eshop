// frontend/src/features/user-area/useOrdersQuery.ts
import { useQuery } from '@tanstack/react-query';
import { OrdersApi } from '../../api';
import { createAuthConfig } from '../../api/apiClient';
import { useAtomValue } from 'jotai';
import { authAtom } from '../auth/authAtom';
import type { ApiOrder } from '../../lib/types';

export function useOrdersQuery() {
  const auth = useAtomValue(authAtom)!;
  return useQuery<ApiOrder[]>({
    queryKey: ['orders'],
    queryFn: async () => {
      const api = new OrdersApi(createAuthConfig(auth.token));
      const response = await api.ordersGetRaw();
      return response.raw.json() as Promise<ApiOrder[]>;
    },
  });
}

export function useOrderDetailQuery(orderId: string) {
  const auth = useAtomValue(authAtom)!;
  return useQuery<ApiOrder>({
    queryKey: ['orders', orderId],
    queryFn: async () => {
      const api = new OrdersApi(createAuthConfig(auth.token));
      const response = await api.ordersIdGetRaw({ id: orderId });
      return response.raw.json() as Promise<ApiOrder>;
    },
    enabled: !!orderId,
  });
}
