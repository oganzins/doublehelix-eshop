// frontend/src/api/apiClient.ts
import { Configuration } from './';

const API_BASE = 'http://localhost:8080';

/**
 * Configuration for public endpoints (ProductsApi).
 * No authentication header is added.
 */
export function createPublicConfig(): Configuration {
  return new Configuration({ basePath: API_BASE });
}

/**
 * Configuration for authenticated endpoints (BasketApi, OrdersApi).
 * Adds `Authorization: Bearer <token>` header to all requests.
 */
export function createAuthConfig(token: string): Configuration {
  return new Configuration({ basePath: API_BASE, accessToken: token });
}
