import React from 'react';
import { DemoProduct, Store } from '../types';

interface DemoComparisonProps {
  selectedIds: string[];
  demoProducts: DemoProduct[];
  stores: Store[];
}

const DemoComparison: React.FC<DemoComparisonProps> = ({ selectedIds, demoProducts, stores }) => {
  const selectedProducts = demoProducts.filter(p => selectedIds.includes(p.id));

  const calculateTotal = (storeId: string) => {
    return selectedProducts.reduce((sum, product) => {
      return sum + (product.prices[storeId] || 0);
    }, 0);
  };

  const totals = stores.map(s => ({
    store: s,
    total: calculateTotal(s.id)
  }));

  const minTotal = Math.min(...totals.map(t => t.total));
  const bestStore = totals.find(t => t.total === minTotal)?.store;

  return (
    <div className="demo-comparison">
      <div className="demo-comparison-header">
        <h2>📊 Сравнение цен</h2>
        <p className="demo-comparison-subtitle">
          {selectedProducts.length} продуктов из {demoProducts.length}
        </p>
      </div>

      {/* Общая стоимость по магазинам */}
      <div className="totals-summary">
        {totals.map(({ store, total }) => {
          const isBest = store.id === bestStore?.id;
          
          return (
            <div
              key={store.id}
              className={`total-card ${isBest ? 'best-total' : ''}`}
            >
              <div className="total-store">
                <span className="total-logo">{store.logo}</span>
                <span className="total-name">{store.name}</span>
              </div>
              <div className={`total-price ${isBest ? 'best' : ''}`}>
                {total.toFixed(2)} ₽
                {isBest && <span className="best-label">⭐ Лучшая цена</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Детальное сравнение по продуктам */}
      <div className="detailed-comparison">
        <h3>Детальное сравнение</h3>
        
        {selectedProducts.map(product => {
          const minPrice = Math.min(...Object.values(product.prices));

          return (
            <div key={product.id} className="detail-product">
              <div className="detail-product-header">
                <span className="detail-icon">{product.icon}</span>
                <div className="detail-product-info">
                  <div className="detail-product-name">{product.name}</div>
                  <div className="detail-product-category">{product.category}</div>
                </div>
              </div>

              <div className="detail-prices">
                {stores.map(store => {
                  const price = product.prices[store.id];
                  const isMin = price === minPrice;

                  return (
                    <div
                      key={store.id}
                      className={`detail-price-row ${isMin ? 'min-price' : ''}`}
                    >
                      <div className="detail-store">
                        <span className="detail-store-logo">{store.logo}</span>
                        <span className="detail-store-name">{store.name}</span>
                      </div>
                      <div className={`detail-price-value ${isMin ? 'best' : ''}`}>
                        {price} ₽
                        {isMin && <span className="min-badge">⭐</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {bestStore && (
        <div className="recommendation-banner">
          <div className="rec-icon">💡</div>
          <div className="rec-text">
            <strong>Рекомендация:</strong>
            <p>Лучше всего купить в {bestStore.logo} {bestStore.name} — сэкономите {(Math.max(...totals.map(t => t.total)) - minTotal).toFixed(2)} ₽</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemoComparison;
