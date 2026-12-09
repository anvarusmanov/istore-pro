export interface Product {
  id: string;
  title: string;
  category: 'iPhone' | 'Mac' | 'iPad' | 'Watch' | 'AirPods' | 'Аксессуары';
  price: number;
  oldPrice?: number;
  inStock: boolean;
  isHit?: boolean;
  isNew?: boolean;
  image: string;
  specs: string[];
}
