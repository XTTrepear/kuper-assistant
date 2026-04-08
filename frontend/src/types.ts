export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Store {
  id: string;
  name: string;
  logo: string;
  color: string;
  products: Product[];
  distance: number; // в км
  rating: number; // от 1 до 5
}

export interface AnalysisCriteria {
  price: {
    totalPrice: number;
    savings: number;
    rank: number;
  };
  distance: {
    km: number;
    rank: number;
  };
  rating: {
    score: number;
    rank: number;
  };
  totalScore: number;
}

export interface Coupon {
  id: string;
  title: string;
  description: string;
  discount: string; // например "15%", "100₽"
  validUntil: string;
  storeId?: string; // привязка к магазину (опционально)
  code: string; // промокод
  icon: string; // эмодзи для купона
}

export interface DemoProduct {
  id: string;
  name: string;
  category: string;
  icon: string; // эмодзи
  prices: {
    [storeId: string]: number; // цена в каждом магазине
  };
}

export type ScreenType = 
  | 'home' 
  | 'cart' 
  | 'comparison' 
  | 'coupons' 
  | 'demo-order'
  | 'demo-comparison'
  | 'profile';
