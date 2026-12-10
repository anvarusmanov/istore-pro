import { axiosInstance } from '@/shared/api/axiosInstance';
import { Product } from '../model/types';

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Apple iPhone 16 Pro Max 256GB Desert Titanium',
    category: 'iPhone',
    price: 134990,
    oldPrice: 149990,
    inStock: true,
    isHit: true,
    image: '',
    specs: ['Экран 6.9" Super Retina XDR', 'Чип A18 Pro', 'Камера 48 МП'],
  },
  {
    id: '2',
    title: 'Apple MacBook Air 13" M3 16GB / 512GB Midnight',
    category: 'Mac',
    price: 142990,
    inStock: true,
    isNew: true,
    image: '',
    specs: ['Чип Apple M3', '16 ГБ объединённой памяти', 'До 18 часов работы'],
  },
  {
    id: '3',
    title: 'Apple Watch Series 10 46mm Jet Black Aluminium',
    category: 'Watch',
    price: 46990,
    oldPrice: 51990,
    inStock: true,
    isHit: true,
    image: '',
    specs: ['OLED-дисплей с широким углом', 'Датчик температуры воды', 'Быстрая зарядка'],
  },
  {
    id: '4',
    title: 'Apple AirPods Pro 2 (USB-C) MagSafe',
    category: 'AirPods',
    price: 24990,
    inStock: true,
    isHit: true,
    image: '',
    specs: ['Активное шумоподавление', 'Чип H2', 'Защита от пыли и влаги IP54'],
  },
  {
    id: '5',
    title: 'Apple iPad Pro 11" M4 256GB Wi-Fi Space Black',
    category: 'iPad',
    price: 112990,
    inStock: true,
    isNew: true,
    image: '',
    specs: ['Дисплей Ultra Retina XDR', 'Чип Apple M4', 'Толщина 5.3 мм'],
  },
  {
    id: '6',
    title: 'Зарядное устройство Apple MagSafe Charger 25W',
    category: 'Аксессуары',
    price: 5490,
    inStock: true,
    image: '',
    specs: ['Мощность до 25 Вт', 'Магнитное крепление', 'Кабель USB-C 1 м'],
  },
];

let cachedProducts: Product[] | null = null;

export const productApi = {
  getAll: async (): Promise<Product[]> => {
    if (cachedProducts) return cachedProducts;
    try {
      const { data } = await axiosInstance.get<Product[]>('/product');
      if (Array.isArray(data) && data.length > 0) {
        cachedProducts = data;
        return data;
      }
      return FALLBACK_PRODUCTS;
    } catch {
      return FALLBACK_PRODUCTS;
    }
  },
    getById: async (id: string): Promise<Product | null> => {
    const all = await productApi.getAll();
    return all.find((item) => item.id === id) || null;
  },

};
