// Tipos del sistema TPV

export type ProductType = 'Cremoso' | 'Leche' | 'Pulpa / Agua';

export type Category = 
  | 'Helados'
  | 'Paletas'
  | 'Malteadas'
  | 'Sundaes'
  | 'Bebidas'
  | 'Postres';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  requiresType: boolean;
  active: boolean;
  description?: string;
}

export interface Site {
  id: string;
  name: string;
  address: string;
}

export interface InventoryItem {
  productId: string;
  siteId: string;
  quantity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  type?: ProductType;
  subtotal: number;
}

export interface Sale {
  id: string;
  siteId: string;
  items: CartItem[];
  total: number;
  timestamp: Date;
}

export interface ProductSales {
  productId: string;
  productName: string;
  totalQuantity: number;
  totalRevenue: number;
}
