import { Store } from './types';

export const mockStores: Store[] = [
  {
    id: 'lenta',
    name: 'Лента',
    logo: '🏪',
    color: '#0066CC',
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
    color: '#E31E24',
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
    color: '#00A651',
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
