import React from 'react';
import { Store, Product } from '../types';

interface ProductComparisonProps {
  stores: Store[];
  store: Store;
  onBack: () => void;
}

const ProductComparison: React.FC<ProductComparisonProps> = ({ stores, store, onBack }) => {
  const getLowestPrice = (productName: string) => {
    const allPrices = stores.map(s => {
      const product = s.products.find(p => p.name === productName);
      return product ? product.price : Infinity;
    });
    return Math.min(...allPrices);
  };

  return (
    <div className="product-comparison">
      <div className="comparison-header">
        <h2>⚠️ Сравнение цен</h2>
        <p className="comparison-subtitle">Цены на продукты из {store.name}</p>
      </div>

      <div className="comparison-list">
        {store.products.map((product: Product) => {
          const lowestPrice = getLowestPrice(product.name);

          return (
            <div key={product.id} className="comparison-item">
              <div className="product-name">{product.name}</div>
              
              <div className="prices-grid">
                {stores.map(s => {
                  const matchingProduct = s.products.find(p => p.name === product.name);
                  const price = matchingProduct ? matchingProduct.price : null;
                  const isLowest = price === lowestPrice && price !== null;

                  return (
                    <div
                      key={s.id}
                      className={`price-item ${isLowest ? 'lowest-price' : ''}`}
                    >
                      <div className="price-store">
                        <span className="price-logo">{s.logo}</span>
                        <span className="price-name">{s.name}</span>
                      </div>
                      <div className={`price-value ${isLowest ? 'best' : ''}`}>
                        {price !== null ? `${price} ₽` : '—'}
                        {isLowest && <span className="best-badge">✓</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductComparison;
