const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Моковые данные магазинов
const stores = [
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

// Получить все магазины
app.get('/api/stores', (req, res) => {
  res.json(stores);
});

// Получить конкретный магазин
app.get('/api/stores/:id', (req, res) => {
  const store = stores.find(s => s.id === req.params.id);
  if (store) {
    res.json(store);
  } else {
    res.status(404).json({ error: 'Store not found' });
  }
});

// Анализ всех магазинов
app.get('/api/analysis', (req, res) => {
  const analysis = stores.map(store => {
    const totalPrice = store.products.reduce(
      (sum, p) => sum + p.price * p.quantity, 
      0
    );
    
    return {
      storeId: store.id,
      name: store.name,
      totalPrice: Math.round(totalPrice * 100) / 100,
      distance: store.distance,
      rating: store.rating,
      productsCount: store.products.length
    };
  });

  // Сортируем по общей цене
  const sortedByPrice = [...analysis].sort((a, b) => a.totalPrice - b.totalPrice);
  const sortedByDistance = [...analysis].sort((a, b) => a.distance - b.distance);
  const sortedByRating = [...analysis].sort((a, b) => b.rating - a.rating);

  const result = analysis.map(item => ({
    ...item,
    priceRank: sortedByPrice.findIndex(s => s.storeId === item.storeId) + 1,
    distanceRank: sortedByDistance.findIndex(s => s.storeId === item.storeId) + 1,
    ratingRank: sortedByRating.findIndex(s => s.storeId === item.storeId) + 1
  }));

  res.json(result);
});

// Получить рекомендацию (лучший магазин)
app.get('/api/recommendation', (req, res) => {
  const analysis = stores.map(store => {
    const totalPrice = store.products.reduce(
      (sum, p) => sum + p.price * p.quantity, 
      0
    );
    
    // Расчет скоринга
    const prices = stores.map(s => 
      s.products.reduce((sum, p) => sum + p.price * p.quantity, 0)
    );
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const maxDistance = Math.max(...stores.map(s => s.distance));
    const minDistance = Math.min(...stores.map(s => s.distance));

    const priceScore = maxPrice === minPrice ? 100 : ((maxPrice - totalPrice) / (maxPrice - minPrice)) * 100;
    const distanceScore = maxDistance === minDistance ? 100 : ((maxDistance - store.distance) / (maxDistance - minDistance)) * 100;
    const ratingScore = ((store.rating - 1) / 4) * 100;

    const totalScore = (priceScore * 0.5) + (distanceScore * 0.25) + (ratingScore * 0.25);

    return {
      ...store,
      totalPrice: Math.round(totalPrice * 100) / 100,
      totalScore: Math.round(totalScore * 100) / 100
    };
  });

  const best = analysis.reduce((best, current) => 
    current.totalScore > best.totalScore ? current : best
  );

  res.json(best);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
