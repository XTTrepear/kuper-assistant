import { Store, Coupon, DemoProduct } from '../types';

export const mockStores: Store[] = [
  {
    id: 'lenta',
    name: 'Лента',
    logo: '🏪',
    color: '#7CB342',
    distance: 2.3,
    rating: 4.2,
    products: [
      { id: '1', name: 'Молоко Простоквашино 3.2%', price: 89.99, quantity: 2 },
      { id: '2', name: 'Хлеб Бородинский', price: 54.99, quantity: 1 },
      { id: '3', name: 'Куриное филе', price: 299.99, quantity: 1 },
      { id: '4', name: 'Картофель 1кг', price: 45.99, quantity: 3 },
      { id: '5', name: 'Яблоки 1кг', price: 119.99, quantity: 2 },
      { id: '6', name: 'Сыр Российский 200г', price: 159.99, quantity: 1 },
      { id: '7', name: 'Макароны Barilla', price: 109.99, quantity: 1 },
      { id: '8', name: 'Кофе Nescafe 95г', price: 349.99, quantity: 1 },
    ]
  },
  {
    id: 'magnit',
    name: 'Магнит',
    logo: '🛒',
    color: '#7CB342',
    distance: 0.8,
    rating: 3.8,
    products: [
      { id: '1', name: 'Молоко Простоквашино 3.2%', price: 92.99, quantity: 2 },
      { id: '2', name: 'Хлеб Бородинский', price: 49.99, quantity: 1 },
      { id: '3', name: 'Куриное филе', price: 319.99, quantity: 1 },
      { id: '4', name: 'Картофель 1кг', price: 42.99, quantity: 3 },
      { id: '5', name: 'Яблоки 1кг', price: 109.99, quantity: 2 },
      { id: '6', name: 'Сыр Российский 200г', price: 149.99, quantity: 1 },
      { id: '7', name: 'Макароны Barilla', price: 115.99, quantity: 1 },
      { id: '8', name: 'Кофе Nescafe 95г', price: 339.99, quantity: 1 },
    ]
  },
  {
    id: 'pyaterochka',
    name: 'Пятёрочка',
    logo: '🍀',
    color: '#7CB342',
    distance: 1.5,
    rating: 4.0,
    products: [
      { id: '1', name: 'Молоко Простоквашино 3.2%', price: 87.99, quantity: 2 },
      { id: '2', name: 'Хлеб Бородинский', price: 52.99, quantity: 1 },
      { id: '3', name: 'Куриное филе', price: 289.99, quantity: 1 },
      { id: '4', name: 'Картофель 1кг', price: 49.99, quantity: 3 },
      { id: '5', name: 'Яблоки 1кг', price: 129.99, quantity: 2 },
      { id: '6', name: 'Сыр Российский 200г', price: 169.99, quantity: 1 },
      { id: '7', name: 'Макароны Barilla', price: 99.99, quantity: 1 },
      { id: '8', name: 'Кофе Nescafe 95г', price: 359.99, quantity: 1 },
    ]
  }
];

// Купоны
export const mockCoupons: Coupon[] = [
  {
    id: 'c1',
    title: 'Скидка 15% на молочные продукты',
    description: 'Действует на молоко, сыр, творог и другую молочку',
    discount: '15%',
    validUntil: '30.04.2026',
    code: 'MILK15',
    icon: '🥛'
  },
  {
    id: 'c2',
    title: '100₽ на первый заказ',
    description: 'Для новых пользователей при заказе от 500₽',
    discount: '100₽',
    validUntil: '15.05.2026',
    code: 'NEW100',
    icon: '🎁'
  },
  {
    id: 'c3',
    title: 'Бесплатная доставка',
    description: 'При заказе от 1000₽',
    discount: '0₽',
    validUntil: '01.06.2026',
    code: 'FREEDEL',
    icon: '🚚'
  },
  {
    id: 'c4',
    title: '20% на фрукты и овощи',
    description: 'Свежие фрукты и овощи со скидкой',
    discount: '20%',
    validUntil: '20.04.2026',
    code: 'FRESH20',
    icon: '🍎'
  },
  {
    id: 'c5',
    title: '50₽ на хлебобулочные',
    description: 'Скидка на хлеб, булки и выпечку',
    discount: '50₽',
    validUntil: '10.05.2026',
    code: 'BREAD50',
    icon: '🍞'
  }
];

// Демо-продукты для сравнения (10 штук)
export const demoProducts: DemoProduct[] = [
  {
    id: 'd1',
    name: 'Молоко Домик в деревне 3.2%',
    category: 'Молочные',
    icon: '🥛',
    prices: { lenta: 94.99, magnit: 97.99, pyaterochka: 91.99 }
  },
  {
    id: 'd2',
    name: 'Хлеб Дарницкий',
    category: 'Хлеб',
    icon: '🍞',
    prices: { lenta: 47.99, magnit: 44.99, pyaterochka: 49.99 }
  },
  {
    id: 'd3',
    name: 'Куриная грудка 1кг',
    category: 'Мясо',
    icon: '🍗',
    prices: { lenta: 289.99, magnit: 309.99, pyaterochka: 279.99 }
  },
  {
    id: 'd4',
    name: 'Бананы 1кг',
    category: 'Фрукты',
    icon: '🍌',
    prices: { lenta: 89.99, magnit: 79.99, pyaterochka: 94.99 }
  },
  {
    id: 'd5',
    name: 'Сыр Ламбер 300г',
    category: 'Молочные',
    icon: '🧀',
    prices: { lenta: 249.99, magnit: 239.99, pyaterochka: 259.99 }
  },
  {
    id: 'd6',
    name: 'Шоколад Milka 100г',
    category: 'Сладости',
    icon: '🍫',
    prices: { lenta: 119.99, magnit: 109.99, pyaterochka: 124.99 }
  },
  {
    id: 'd7',
    name: 'Рис Мистраль 900г',
    category: 'Крупы',
    icon: '🍚',
    prices: { lenta: 89.99, magnit: 94.99, pyaterochka: 84.99 }
  },
  {
    id: 'd8',
    name: 'Масло оливковое 500мл',
    category: 'Масла',
    icon: '🫒',
    prices: { lenta: 399.99, magnit: 419.99, pyaterochka: 389.99 }
  },
  {
    id: 'd9',
    name: 'Яйцо С0 10шт',
    category: 'Молочные',
    icon: '🥚',
    prices: { lenta: 109.99, magnit: 99.99, pyaterochka: 114.99 }
  },
  {
    id: 'd10',
    name: 'Чай Greenfield 100 пак.',
    category: 'Напитки',
    icon: '🍵',
    prices: { lenta: 259.99, magnit: 269.99, pyaterochka: 249.99 }
  }
];
