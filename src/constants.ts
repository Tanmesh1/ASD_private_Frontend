import { type Product, type Category } from './types';

export const API_BASE_URL = 'http://localhost:8000/api/v1';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Air Max Crimson',
    price: 129.0,
    quantity: 42,
    category: 'Footwear',
    sku: 'ARCH-2024-RED',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400',
    status: 'Healthy',
    location: 'Aisle 4, Bay C',
    demand: 'High (+14%)',
    description: 'Engineered for explosive movement and sustained comfort. The Velocity Prime X1 features our patented responsive mesh and a dual-density midsole for maximum energy return.',
    tags: ['Lightweight', 'Breathable', 'Limited Edition']
  },
  {
    id: '2',
    name: 'Nordic Chrono',
    price: 89.5,
    quantity: 2,
    category: 'Accessories',
    sku: 'WATCH-NRD-01',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=400',
    status: 'Low',
    location: 'Aisle 1, Shelf B',
    demand: 'Moderate',
    description: 'A minimalist timepiece designed for the modern professional. Features a genuine leather strap and scratch-resistant sapphire glass.',
    tags: ['Minimalist', 'Leather', 'Professional']
  },
  {
    id: '3',
    name: 'Studio Pro X1',
    price: 249.0,
    quantity: 15,
    category: 'Electronics',
    sku: 'AUDIO-SPX-01',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400',
    status: 'Healthy',
    location: 'Aisle 2, Bay A',
    demand: 'High',
    description: 'Professional-grade noise-canceling headphones with studio-quality sound reproduction.',
    tags: ['Audio', 'Wireless', 'Premium']
  },
  {
    id: '4',
    name: 'Instant Frame',
    price: 110.0,
    quantity: 8,
    category: 'Photography',
    sku: 'CAM-INST-04',
    image: 'https://images.unsplash.com/photo-1526170315870-ef6d82f583ad?auto=format&fit=crop&q=80&w=400',
    status: 'Healthy',
    location: 'Aisle 3, Shelf D',
    demand: 'Stable',
    description: 'Capture memories instantly with this vintage-inspired analog camera.',
    tags: ['Analog', 'Vintage', 'Portable']
  },
  {
    id: '5',
    name: 'Slate 11 Air',
    price: 599.0,
    quantity: 1,
    category: 'Computing',
    sku: 'TAB-S11-AIR',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400',
    status: 'Low',
    location: 'Aisle 2, Bay B',
    demand: 'High',
    description: 'Ultra-thin, high-performance tablet for creators on the go.',
    tags: ['Computing', 'Tablet', 'Pro']
  }
];

export const MOCK_CATEGORIES: Category[] = [
  { id: '1', name: 'Electronics', productCount: 42, icon: 'devices' },
  { id: '2', name: 'Furniture', productCount: 18, icon: 'chair' },
  { id: '3', name: 'Apparel', productCount: 126, icon: 'apparel' },
  { id: '4', name: 'Food & Beverage', productCount: 89, icon: 'restaurant' },
  { id: '5', name: 'Sporting Goods', productCount: 34, icon: 'fitness_center' }
];
