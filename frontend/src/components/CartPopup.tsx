import React from 'react';
import { Store } from '../types';

interface CartPopupProps {
  store: Store;
  onClose: () => void;
}

const CartPopup: React.FC<CartPopupProps> = ({ store, onClose }) => {
  const total = store.products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content popup-cart" onClick={(e) => e.stopPropagation()}>
        <div className="popup-header">
          <h3 className="mb-0">
            {store.logo} Корзина: {store.name}
          </h3>
          <button type="button" className="btn-close" onClick={onClose}></button>
        </div>

        <div className="popup-body">
          <ul className="product-list list-group">
            {store.products.map(product => (
              <li key={product.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>{product.name}</strong>
                  <br />
                  <small className="text-muted">Кол-во: {product.quantity}</small>
                </div>
                <span className="price-tag" style={{ color: store.color }}>
                  {(product.price * product.quantity).toFixed(2)} ₽
                </span>
              </li>
            ))}
          </ul>

          <div className="total-section mt-3 p-3 bg-light rounded">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Итого:</h5>
              <h4 className="mb-0" style={{ color: store.color }}>
                {total.toFixed(2)} ₽
              </h4>
            </div>
          </div>
        </div>

        <div className="popup-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPopup;
