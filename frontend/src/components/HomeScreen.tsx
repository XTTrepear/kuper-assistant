import React from 'react';
import { Store } from '../types';

interface HomeScreenProps {
  stores: Store[];
  onCartClick: (store: Store) => void;
  onComparisonClick: (store: Store) => void;
  onCouponsClick: () => void;
  onDemoOrderClick: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({
  stores,
  onCartClick,
  onComparisonClick,
  onCouponsClick,
  onDemoOrderClick
}) => {
  const getTotalPrice = (store: Store) => {
    return store.products.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );
  };

  return (
    <div className="home-screen">
      {/* Кнопки навигации */}
      <div className="quick-actions">
        <button className="action-btn action-coupons" onClick={onCouponsClick}>
          <span className="action-icon">🎟️</span>
          <span className="action-label">Купоны</span>
        </button>
        <button className="action-btn action-demo" onClick={onDemoOrderClick}>
          <span className="action-icon">🛒</span>
          <span className="action-label">Демо-заказ</span>
        </button>
      </div>

      {/* Список корзин магазинов */}
      <div className="stores-list">
        {stores.map(store => {
          const totalPrice = getTotalPrice(store);
          
          return (
            <div key={store.id} className="store-block">
              <div className="store-header" style={{ borderLeft: `5px solid ${store.color}` }}>
                <div className="store-info">
                  <div className="store-name-row">
                    <span className="store-logo">{store.logo}</span>
                    <h3 className="store-name">{store.name}</h3>
                  </div>
                  <div className="store-stats">
                    <span className="stat">📍 {store.distance} км</span>
                    <span className="stat">⭐ {store.rating}</span>
                  </div>
                </div>
                <button
                  className="btn-compare"
                  onClick={() => onComparisonClick(store)}
                  title="Сравнить цены"
                >
                  ⚠️
                </button>
              </div>

              <div
                className="store-cart"
                onClick={() => onCartClick(store)}
              >
                <div className="cart-summary">
                  <div className="cart-label">Корзина:</div>
                  <div className="cart-price">{totalPrice.toFixed(2)} ₽</div>
                </div>
                <div className="cart-products-preview">
                  {store.products.slice(0, 3).map((p, idx) => (
                    <div key={idx} className="mini-product">
                      <span>{p.name}</span>
                      <span className="mini-price">{p.price} ₽</span>
                    </div>
                  ))}
                  {store.products.length > 3 && (
                    <div className="more-products">
                      +{store.products.length - 3} ещё...
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomeScreen;
