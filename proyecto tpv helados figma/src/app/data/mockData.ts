import { Product, Site, InventoryItem } from '../types';

export const SITES: Site[] = [
  {
    id: 'sede-1',
    name: 'Heladería Centro',
    address: 'Av. Principal 123, Centro',
  },
  {
    id: 'sede-2',
    name: 'Heladería Norte',
    address: 'Calle 45 #67-89, Zona Norte',
  },
  {
    id: 'sede-3',
    name: 'Heladería Sur',
    address: 'Carrera 12 #34-56, Zona Sur',
  },
];

export const PRODUCTS: Product[] = [
  // Helados
  {
    id: 'prod-1',
    name: 'Helado Chocolate',
    category: 'Helados',
    price: 4.50,
    requiresType: true,
    active: true,
    description: 'Delicioso helado de chocolate',
  },
  {
    id: 'prod-2',
    name: 'Helado Vainilla',
    category: 'Helados',
    price: 4.00,
    requiresType: true,
    active: true,
    description: 'Clásico helado de vainilla',
  },
  {
    id: 'prod-3',
    name: 'Helado Fresa',
    category: 'Helados',
    price: 4.50,
    requiresType: true,
    active: true,
    description: 'Refrescante helado de fresa',
  },
  {
    id: 'prod-4',
    name: 'Helado Mango',
    category: 'Helados',
    price: 5.00,
    requiresType: true,
    active: true,
    description: 'Tropical helado de mango',
  },
  {
    id: 'prod-5',
    name: 'Helado Pistacho',
    category: 'Helados',
    price: 5.50,
    requiresType: true,
    active: true,
    description: 'Exquisito helado de pistacho',
  },
  
  // Paletas
  {
    id: 'prod-6',
    name: 'Paleta de Limón',
    category: 'Paletas',
    price: 2.50,
    requiresType: false,
    active: true,
    description: 'Paleta refrescante de limón',
  },
  {
    id: 'prod-7',
    name: 'Paleta de Sandía',
    category: 'Paletas',
    price: 2.50,
    requiresType: false,
    active: true,
    description: 'Paleta natural de sandía',
  },
  {
    id: 'prod-8',
    name: 'Paleta de Coco',
    category: 'Paletas',
    price: 3.00,
    requiresType: false,
    active: true,
    description: 'Cremosa paleta de coco',
  },
  
  // Malteadas
  {
    id: 'prod-9',
    name: 'Malteada Chocolate',
    category: 'Malteadas',
    price: 6.00,
    requiresType: false,
    active: true,
    description: 'Espesa malteada de chocolate',
  },
  {
    id: 'prod-10',
    name: 'Malteada Oreo',
    category: 'Malteadas',
    price: 6.50,
    requiresType: false,
    active: true,
    description: 'Malteada con galletas Oreo',
  },
  {
    id: 'prod-11',
    name: 'Malteada Fresa',
    category: 'Malteadas',
    price: 6.00,
    requiresType: false,
    active: true,
    description: 'Dulce malteada de fresa',
  },
  
  // Sundaes
  {
    id: 'prod-12',
    name: 'Sundae Brownie',
    category: 'Sundaes',
    price: 7.50,
    requiresType: false,
    active: true,
    description: 'Sundae con brownie y chocolate',
  },
  {
    id: 'prod-13',
    name: 'Sundae Caramelo',
    category: 'Sundaes',
    price: 7.00,
    requiresType: false,
    active: true,
    description: 'Sundae bañado en caramelo',
  },
  {
    id: 'prod-14',
    name: 'Sundae Frutas',
    category: 'Sundaes',
    price: 7.50,
    requiresType: false,
    active: true,
    description: 'Sundae con frutas frescas',
  },
  
  // Bebidas
  {
    id: 'prod-15',
    name: 'Café Frappé',
    category: 'Bebidas',
    price: 5.00,
    requiresType: false,
    active: true,
    description: 'Café helado batido',
  },
  {
    id: 'prod-16',
    name: 'Smoothie Frutas',
    category: 'Bebidas',
    price: 5.50,
    requiresType: false,
    active: true,
    description: 'Smoothie de frutas naturales',
  },
  
  // Postres
  {
    id: 'prod-17',
    name: 'Torta Helada',
    category: 'Postres',
    price: 8.00,
    requiresType: false,
    active: true,
    description: 'Porción de torta helada',
  },
  {
    id: 'prod-18',
    name: 'Waffle con Helado',
    category: 'Postres',
    price: 7.50,
    requiresType: false,
    active: true,
    description: 'Waffle caliente con helado',
  },
];

// Inventario inicial para cada sede
export const INITIAL_INVENTORY: InventoryItem[] = [
  // Sede Centro
  ...PRODUCTS.map(p => ({
    productId: p.id,
    siteId: 'sede-1',
    quantity: Math.floor(Math.random() * 50) + 20, // 20-70 unidades
  })),
  
  // Sede Norte
  ...PRODUCTS.map(p => ({
    productId: p.id,
    siteId: 'sede-2',
    quantity: Math.floor(Math.random() * 40) + 15, // 15-55 unidades
  })),
  
  // Sede Sur
  ...PRODUCTS.map(p => ({
    productId: p.id,
    siteId: 'sede-3',
    quantity: Math.floor(Math.random() * 60) + 25, // 25-85 unidades
  })),
];
