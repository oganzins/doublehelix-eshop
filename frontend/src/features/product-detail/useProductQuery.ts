// frontend/src/features/product-detail/useProductQuery.ts
import { useQuery } from '@tanstack/react-query';
import { ProductsApi } from '../../api';
import { createPublicConfig } from '../../api/apiClient';
import type { ApiProduct } from '../../lib/types';

export function useProductQuery(productId: string) {
  return useQuery<ApiProduct>({
    queryKey: ['products', productId],
    queryFn: async () => {
      const api = new ProductsApi(createPublicConfig());
      const response = await api.productsIdGetRaw({ id: productId });
      return response.raw.json() as Promise<ApiProduct>;
    },
    enabled: !!productId,
  });
}
