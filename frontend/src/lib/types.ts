// frontend/src/lib/types.ts

export interface ApiProduct {
  id: { value: string };        // ProductId record struct — GUID wrapped
  name: string;
  brand: string;
  description: string;
  price: number;
  category: 0 | 1 | 2 | 3;     // ProductCategory: Laptops=0, Phones=1, Tablets=2, Accessories=3
  stockStatus: 0 | 1;           // StockStatus: InStock=0, OutOfStock=1
  imageUrl: string;
}

export interface ApiBasket {
  userId: { value: string };
  items: ApiBasketItem[];
  total: number;
}

export interface ApiBasketItem {
  productId: string;            // plain Guid string (NOT wrapped)
  productName: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface ApiOrder {
  id: { value: string };        // OrderId record struct — GUID wrapped
  userId: { value: string };
  referenceNumber: string;
  createdAt: string;            // ISO 8601 datetime string
  items: ApiOrderItem[];
  deliveryAddress: ApiDeliveryAddress;
  status: 0 | 1 | 2;           // OrderStatus: Processing=0, Dispatched=1, Delivered=2
  total: number;
}

export interface ApiOrderItem {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface ApiDeliveryAddress {
  fullName: string;
  line1: string;
  line2: string | null;
  city: string;
  postcode: string;
  country: string;
}

export interface CreateOrderResponse {
  orderId: string;              // Guid directly (orderId.Value from C# — NOT wrapped)
  referenceNumber: string;
}

/** Display labels for ProductCategory numeric enum values */
export const CATEGORY_LABELS: Record<number, string> = {
  0: 'Laptops',
  1: 'Phones',
  2: 'Tablets',
  3: 'Accessories',
};

/** Numeric enum for product categories matching C# ProductCategory */
export enum ProductCategory {
  Laptops = 0,
  Phones = 1,
  Tablets = 2,
  Accessories = 3,
}

/** Numeric enum for stock status matching C# StockStatus */
export enum StockStatus {
  InStock = 0,
  OutOfStock = 1,
}

/** Numeric enum for order status matching C# OrderStatus */
export enum OrderStatus {
  Processing = 0,
  Dispatched = 1,
  Delivered = 2,
}
