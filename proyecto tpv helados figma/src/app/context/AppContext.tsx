import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  Product,
  Site,
  InventoryItem,
  CartItem,
  Sale,
  ProductType,
} from '../types';
import { SITES, PRODUCTS, INITIAL_INVENTORY } from '../data/mockData';

interface AppContextType {
  // Sede actual
  currentSite: Site | null;
  setCurrentSite: (site: Site | null) => void;
  
  // Productos
  products: Product[];
  updateProduct: (productId: string, updates: Partial<Product>) => void;
  
  // Inventario
  inventory: InventoryItem[];
  getInventoryForSite: (siteId: string) => InventoryItem[];
  getProductStock: (productId: string, siteId: string) => number;
  updateStock: (productId: string, siteId: string, newQuantity: number) => void;
  decreaseStock: (productId: string, siteId: string, quantity: number) => void;
  
  // Carrito
  cart: CartItem[];
  addToCart: (product: Product, type?: ProductType) => void;
  removeFromCart: (index: number) => void;
  updateCartQuantity: (index: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  
  // Ventas
  sales: Sale[];
  completeSale: () => Promise<void>;
  getSalesForSite: (siteId: string) => Sale[];
  
  // UI States
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentSite, setCurrentSite] = useState<Site | null>(null);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Productos
  const updateProduct = (productId: string, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, ...updates } : p))
    );
  };

  // Inventario
  const getInventoryForSite = (siteId: string) => {
    return inventory.filter(item => item.siteId === siteId);
  };

  const getProductStock = (productId: string, siteId: string) => {
    const item = inventory.find(
      inv => inv.productId === productId && inv.siteId === siteId
    );
    return item?.quantity ?? 0;
  };

  const updateStock = (productId: string, siteId: string, newQuantity: number) => {
    setInventory(prev =>
      prev.map(item =>
        item.productId === productId && item.siteId === siteId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const decreaseStock = (productId: string, siteId: string, quantity: number) => {
    setInventory(prev =>
      prev.map(item =>
        item.productId === productId && item.siteId === siteId
          ? { ...item, quantity: Math.max(0, item.quantity - quantity) }
          : item
      )
    );
  };

  // Carrito
  const addToCart = (product: Product, type?: ProductType) => {
    const newItem: CartItem = {
      product,
      quantity: 1,
      type,
      subtotal: product.price,
    };
    setCart(prev => [...prev, newItem]);
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateCartQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    
    setCart(prev =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              quantity,
              subtotal: item.product.price * quantity,
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.subtotal, 0);
  };

  // Ventas
  const completeSale = async () => {
    if (!currentSite || cart.length === 0) return;

    setIsLoading(true);

    // Simular llamada API
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newSale: Sale = {
      id: `sale-${Date.now()}`,
      siteId: currentSite.id,
      items: [...cart],
      total: getCartTotal(),
      timestamp: new Date(),
    };

    // Descontar inventario
    cart.forEach(item => {
      decreaseStock(item.product.id, currentSite.id, item.quantity);
    });

    setSales(prev => [...prev, newSale]);
    clearCart();
    setIsLoading(false);
  };

  const getSalesForSite = (siteId: string) => {
    return sales.filter(sale => sale.siteId === siteId);
  };

  const value: AppContextType = {
    currentSite,
    setCurrentSite,
    products,
    updateProduct,
    inventory,
    getInventoryForSite,
    getProductStock,
    updateStock,
    decreaseStock,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    sales,
    completeSale,
    getSalesForSite,
    isLoading,
    setIsLoading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export { SITES };
