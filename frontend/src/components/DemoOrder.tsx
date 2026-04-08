import React, { useState } from 'react';
import { DemoProduct, Store } from '../types';

interface DemoOrderProps {
  demoProducts: DemoProduct[];
  stores: Store[];
  onShowComparison: (selectedIds: string[]) => void;
}

const DemoOrder: React.FC<DemoOrderProps> = ({ demoProducts, stores, onShowComparison }) => {
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set());
  const [showCouponMessage, setShowCouponMessage] = useState(true);

  const toggleProduct = (id: string) => {
    const newSelected = new Set(selectedProducts);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedProducts(newSelected);
  };

  const handleContinue = () => {
    if (selectedProducts.size > 0) {
      onShowComparison(Array.from(selectedProducts));
    }
  };

  const handleSelectAll = () => {
    if (selectedProducts.size === demoProducts.length) {
      setSelectedProducts(new Set());
    } else {
      setSelectedProducts(new Set(demoProducts.map(p => p.id)));
    }
  };

  return (
    <div className="demo-order">
      {/* Сообщение с купоном */}
      {showCouponMessage && (
        <div className="coupon-message-banner">
          <div className="coupon-message-content">
            <span className="coupon-message-icon">🎉</span>
            <div className="coupon-message-text">
              <strong>У вас есть купон на скидку 15%!</strong>
              <p className="coupon-message-sub">Примените его при оформлении заказа</p>
            </div>
          </div>
          <button
            className="btn-close-coupon"
            onClick={() => setShowCouponMessage(false)}
          >
            ✕
          </button>
        </div>
      )}

      <div className="demo-header">
        <h2>🛒 Сделать заказ</h2>
        <p className="demo-subtitle">Выберите продукты для сравнения цен</p>
      </div>

      <div className="demo-controls">
        <button className="btn-select-all" onClick={handleSelectAll}>
          {selectedProducts.size === demoProducts.length ? 'Снять все' : 'Выбрать все'}
        </button>
        <span className="selected-count">
          Выбрано: {selectedProducts.size} из {demoProducts.length}
        </span>
      </div>

      <div className="demo-products-list">
        {demoProducts.map(product => {
          const isSelected = selectedProducts.has(product.id);
          const minPrice = Math.min(...Object.values(product.prices));

          return (
            <div
              key={product.id}
              className={`demo-product-item ${isSelected ? 'selected' : ''}`}
              onClick={() => toggleProduct(product.id)}
            >
              <div className="product-checkbox">
                {isSelected ? '☑' : '☐'}
              </div>
              <div className="product-icon">{product.icon}</div>
              <div className="product-details">
                <div className="product-name">{product.name}</div>
                <div className="product-category">{product.category}</div>
                <div className="product-price-from">от {minPrice} ₽</div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedProducts.size > 0 && (
        <div className="demo-bottom-bar">
          <button className="btn-compare-selected" onClick={handleContinue}>
            Сравнить цены ({selectedProducts.size})
          </button>
        </div>
      )}
    </div>
  );
};

export default DemoOrder;
