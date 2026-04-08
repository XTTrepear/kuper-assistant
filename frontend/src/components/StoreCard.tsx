import React from 'react';
import { Store } from '../types';

interface StoreCardProps {
  store: Store;
  totalPrice: number;
  onClick: () => void;
}

const StoreCard: React.FC<StoreCardProps> = ({ store, totalPrice, onClick }) => {
  return (
    <div 
      className="card store-card h-100" 
      style={{ cursor: 'pointer', borderLeft: `5px solid ${store.color}` }}
      onClick={onClick}
    >
      <div className="card-body">
        <div className="d-flex align-items-center mb-3">
          <span className="store-logo me-3">{store.logo}</span>
          <h5 className="card-title mb-0">{store.name}</h5>
        </div>
        
        <div className="store-stats">
          <div className="stat-item mb-2">
            <small className="text-muted d-block">До корзины:</small>
            <strong style={{ fontSize: '1.5rem', color: store.color }}>
              {totalPrice.toFixed(2)} ₽
            </strong>
          </div>
          
          <div className="row text-center mt-3">
            <div className="col-4">
              <div className="stat-badge">
                <small className="text-muted d-block">Расст.</small>
                <strong>{store.distance} км</strong>
              </div>
            </div>
            <div className="col-4">
              <div className="stat-badge">
                <small className="text-muted d-block">Рейтинг</small>
                <strong>⭐ {store.rating}</strong>
              </div>
            </div>
            <div className="col-4">
              <div className="stat-badge">
                <small className="text-muted d-block">Товаров</small>
                <strong>{store.products.length}</strong>
              </div>
            </div>
          </div>
        </div>

        <button 
          className="btn btn-outline-primary w-100 mt-3"
          style={{ borderColor: store.color, color: store.color }}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
        >
          📊 Анализировать
        </button>
      </div>
    </div>
  );
};

export default StoreCard;
