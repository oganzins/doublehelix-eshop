// frontend/src/features/checkout/useCheckoutMutation.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { OrdersApi } from '../../api';
import { createAuthConfig } from '../../api/apiClient';
import { useAtomValue } from 'jotai';
import { authAtom } from '../auth/authAtom';
import type { CreateOrderResponse } from '../../lib/types';

export interface CheckoutFormData {
  fullName: string;
  line1: string;
  line2?: string | null;
  city: string;
  postcode: string;
  country: string;
}

export function useCheckoutMutation() {
  const auth = useAtomValue(authAtom)!;
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (address: CheckoutFormData): Promise<CreateOrderResponse> => {
      const api = new OrdersApi(createAuthConfig(auth.token));
      const response = await api.ordersPostRaw({
        createOrderRequest: {
          fullName: address.fullName,
          line1: address.line1,
          line2: address.line2 ?? undefined, // generated client uses optional string
          city: address.city,
          postcode: address.postcode,
          country: address.country,
        },
      });
      return response.raw.json() as Promise<CreateOrderResponse>;
    },
    onSuccess: () => {
      // Basket is cleared server-side when an order is created — invalidate to sync
      qc.invalidateQueries({ queryKey: ['basket'] });
    },
  });
}
