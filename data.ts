
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'Todos', icon: 'LayoutGrid' },
  { id: 'eletronicos', name: 'Eletrónicos', icon: 'Smartphone' },
  { id: 'moda', name: 'Moda', icon: 'Shirt' },
  { id: 'casa', name: 'Casa', icon: 'Home' },
  { id: 'beleza', name: 'Beleza', icon: 'Sparkles' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    description: 'O smartphone mais avançado com titânio de classe aeroespacial, chip A17 Pro e sistema de câmara ultra-potente.',
    price: 1450000,
    category: 'eletronicos',
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&h=800&fit=crop',
    rating: 4.9,
    stock: 12,
    isNew: true
  },
  {
    id: '2',
    name: 'Relógio Casio Edifice Gold',
    description: 'Cronógrafo clássico com acabamento em dourado premium, resistência à água e design executivo para o dia a dia.',
    price: 185000,
    category: 'moda',
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=800&h=800&fit=crop',
    rating: 4.7,
    stock: 8,
    isNew: true
  },
  {
    id: '3',
    name: 'Auscultadores Sony WH-1000XM5',
    description: 'Líder em cancelamento de ruído, com som de alta fidelidade e conforto excepcional para viagens longas.',
    price: 320000,
    category: 'eletronicos',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&h=800&fit=crop',
    rating: 4.8,
    stock: 15
  },
  {
    id: '4',
    name: 'Sofá de Canto Moderno Velvet',
    description: 'Tecido aveludado de alta qualidade e estrutura reforçada. Ideal para salas espaçosas e modernas em Luanda.',
    price: 850000,
    category: 'casa',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&h=800&fit=crop',
    rating: 4.6,
    stock: 4
  },
  {
    id: '5',
    name: 'Perfume Dior Sauvage 100ml',
    description: 'Uma fragrância radicalmente fresca, bruta e nobre ao mesmo tempo. O favorito absoluto em Angola.',
    price: 145000,
    category: 'beleza',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&h=800&fit=crop',
    rating: 5.0,
    stock: 30,
    isNew: true
  },
  {
    id: '6',
    name: 'Samsung Smart TV 55" QLED 4K',
    description: 'Cores cinematográficas e pretos profundos com tecnologia Quantum Dot. Perfeita para cinema em casa.',
    price: 580000,
    category: 'eletronicos',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=800&h=800&fit=crop',
    rating: 4.7,
    stock: 10
  }
];
