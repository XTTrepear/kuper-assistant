import React, { useState } from 'react';
import { Coupon, Store } from '../types';

interface CouponsScreenProps {
  coupons: Coupon[];
  stores: Store[];
}

const CouponsScreen: React.FC<CouponsScreenProps> = ({ coupons, stores }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Фильтрация по магазину
  const filteredCoupons = activeFilter === 'all'
    ? coupons
    : coupons.filter(c => c.storeId === activeFilter);

  // Получаем магазин по id
  const getStoreById = (id: string) => stores.find(s => s.id === id);

  return (
    <div className="coupons-screen">
      <div className="coupons-header">
        <h2>🎟️ Купоны и промокоды</h2>
        <p className="coupons-subtitle">Экономьте с купонами по магазинам</p>
      </div>

      {/* Фильтры по магазинам */}
      <div className="coupon-filters">
        <button
          className={`filter-chip ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          Все
        </button>
        {stores.map(store => (
          <button
            key={store.id}
            className={`filter-chip ${activeFilter === store.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(store.id)}
          >
            <span>{store.logo}</span> {store.name}
          </button>
        ))}
      </div>

      {/* Список купонов */}
      <div className="coupons-list">
        {filteredCoupons.length === 0 ? (
          <div className="no-coupons">
            <span className="no-coupons-icon">😔</span>
            <p>Купонов для этого магазина пока нет</p>
          </div>
        ) : (
          filteredCoupons.map(coupon => {
            const store = getStoreById(coupon.storeId || '');

            return (
              <div key={coupon.id} className="coupon-card">
                <div className="coupon-top">
                  <div className="coupon-icon">{coupon.icon}</div>
                  <div className="coupon-info">
                    {store && (
                      <div className="coupon-store-badge">
                        <span className="coupon-store-logo">{store.logo}</span>
                        {store.name}
                      </div>
                    )}
                    <h3 className="coupon-title">{coupon.title}</h3>
                    <p className="coupon-description">{coupon.description}</p>
                  </div>
                  <div className="coupon-discount">{coupon.discount}</div>
                </div>

                <div className="coupon-bottom">
                  <div className="coupon-code">
                    <span className="code-text">{coupon.code}</span>
                  </div>
                  <button
                    className="btn-copy"
                    onClick={() => handleCopyCode(coupon.code, coupon.id)}
                  >
                    {copiedId === coupon.id ? '✓ Скопировано' : 'Копировать'}
                  </button>
                </div>

                <div className="coupon-valid">
                  Действует до: {coupon.validUntil}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default CouponsScreen;
