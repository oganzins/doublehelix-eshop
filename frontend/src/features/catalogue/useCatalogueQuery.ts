// frontend/src/features/catalogue/useCatalogueQuery.ts
import { useQuery } from '@tanstack/react-query';
import { ProductsApi } from '../../api';
import { createPublicConfig } from '../../api/apiClient';
import type { ApiProduct } from '../../lib/types';

export function useCatalogueQuery() {
  return useQuery<ApiProduct[]>({
    queryKey: ['products'],
    queryFn: async () => {
      const api = new ProductsApi(createPublicConfig());
      const response = await api.productsGetRaw({});
      return response.raw.json() as Promise<ApiProduct[]>;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes — product catalogue is static in demo
  });
}
