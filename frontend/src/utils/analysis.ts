import { Store, AnalysisCriteria } from '../types';

export const calculateTotalPrice = (store: Store): number => {
  return store.products.reduce((sum, product) => sum + product.price * product.quantity, 0);
};

export const analyzeStores = (stores: Store[]): Map<string, AnalysisCriteria> => {
  const analysis = new Map<string, AnalysisCriteria>();

  // Рассчитываем показатели для каждого магазина
  const storesWithTotals = stores.map(store => ({
    store,
    totalPrice: calculateTotalPrice(store)
  }));

  // Сортируем по цене (для ранга)
  const sortedByPrice = [...storesWithTotals].sort((a, b) => a.totalPrice - b.totalPrice);
  const sortedByDistance = [...stores].sort((a, b) => a.distance - b.distance);
  const sortedByRating = [...stores].sort((a, b) => b.rating - a.rating);

  const minPrice = Math.min(...storesWithTotals.map(s => s.totalPrice));
  const maxPrice = Math.max(...storesWithTotals.map(s => s.totalPrice));

  storesWithTotals.forEach(({ store, totalPrice }) => {
    const priceRank = sortedByPrice.findIndex(s => s.store.id === store.id) + 1;
    const distanceRank = sortedByDistance.findIndex(s => s.id === store.id) + 1;
    const ratingRank = sortedByRating.findIndex(s => s.id === store.id) + 1;

    const savings = maxPrice - totalPrice;

    // Нормализуем показатели (0-100)
    const priceScore = maxPrice === minPrice ? 100 : ((maxPrice - totalPrice) / (maxPrice - minPrice)) * 100;
    const distanceScore = stores.length > 1 
      ? ((Math.max(...stores.map(s => s.distance)) - store.distance) / 
         (Math.max(...stores.map(s => s.distance)) - Math.min(...stores.map(s => s.distance)))) * 100 
      : 100;
    const ratingScore = ((store.rating - 1) / 4) * 100;

    // Общий скор (взвешенный)
    const totalScore = (priceScore * 0.5) + (distanceScore * 0.25) + (ratingScore * 0.25);

    analysis.set(store.id, {
      price: {
        totalPrice: Math.round(totalPrice * 100) / 100,
        savings: Math.round(savings * 100) / 100,
        rank: priceRank
      },
      distance: {
        km: store.distance,
        rank: distanceRank
      },
      rating: {
        score: store.rating,
        rank: ratingRank
      },
      totalScore: Math.round(totalScore * 100) / 100
    });
  });

  return analysis;
};

export const getBestStore = (analysis: Map<string, AnalysisCriteria>, stores: Store[]): Store | null => {
  let bestId = '';
  let bestScore = -1;

  analysis.forEach((criteria, storeId) => {
    if (criteria.totalScore > bestScore) {
      bestScore = criteria.totalScore;
      bestId = storeId;
    }
  });

  return stores.find(s => s.id === bestId) || null;
};
