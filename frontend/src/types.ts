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
