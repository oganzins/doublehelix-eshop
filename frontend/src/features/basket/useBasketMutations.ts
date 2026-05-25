// frontend/src/features/basket/useBasketMutations.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BasketApi } from '../../api';
import { createAuthConfig } from '../../api/apiClient';
import { useAtomValue } from 'jotai';
import { authAtom } from '../auth/authAtom';

export function useAddToBasket() {
  const auth = useAtomValue(authAtom)!;
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { productId: string; quantity: number }) => {
      const api = new BasketApi(createAuthConfig(auth.token));
      const response = await api.basketItemsPostRaw({
        addItemToBasketRequest: { productId: vars.productId, quantity: vars.quantity },
      });
      return response.raw.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['basket'] }),
  });
}

export function useUpdateQuantity() {
  const auth = useAtomValue(authAtom)!;
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { productId: string; newQuantity: number }) => {
      const api = new BasketApi(createAuthConfig(auth.token));
      const response = await api.basketItemsProductIdPutRaw({
        productId: vars.productId,
        updateQuantityRequest: { newQuantity: vars.newQuantity },
      });
      return response.raw.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['basket'] }),
  });
}

export function useRemoveFromBasket() {
  const auth = useAtomValue(authAtom)!;
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (productId: string) => {
      const api = new BasketApi(createAuthConfig(auth.token));
      await api.basketItemsProductIdDeleteRaw({ productId });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['basket'] }),
  });
}
