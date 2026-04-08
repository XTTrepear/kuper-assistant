import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { mockStores } from './data/mockData';
import { analyzeStores, getBestStore } from './utils/analysis';
import StoreCard from './components/StoreCard';
import AnalysisPopup from './components/AnalysisPopup';
import CartPopup from './components/CartPopup';
import { Store } from './types';

const App: React.FC = () => {
  const [stores] = useState<Store[]>(mockStores);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const analysis = analyzeStores(stores);
  const bestStore = getBestStore(analysis, stores);

  const handleStoreClick = (store: Store) => {
    setSelectedStore(store);
    setShowCart(true);
  };

  const handleAnalyzeClick = (store: Store) => {
    setSelectedStore(store);
    setShowAnalysis(true);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <h1 className="app-title mb-0">🛍️ Купер Ассистент</h1>
              <p className="app-subtitle mb-0">Сравниваем корзины из разных магазинов</p>
            </div>
            {bestStore && (
              <div className="best-recommendation">
                <small>Рекомендация:</small>
                <strong>{bestStore.logo} {bestStore.name}</strong>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container py-4">
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="section-title">Ваши корзины</h2>
            <p className="text-muted">Нажмите на карточку, чтобы посмотреть содержимое корзины</p>
          </div>
        </div>

        <div className="row g-4">
          {stores.map(store => {
            const totalPrice = store.products.reduce(
              (sum, p) => sum + p.price * p.quantity, 
              0
            );
            
            return (
              <div key={store.id} className="col-md-4">
                <StoreCard 
                  store={store}
                  totalPrice={totalPrice}
                  onClick={() => handleStoreClick(store)}
                />
                <button
                  className="btn btn-sm btn-link w-100 mt-2"
                  style={{ color: store.color }}
                  onClick={() => handleAnalyzeClick(store)}
                >
                  Подробнее о корзине
                </button>
              </div>
            );
          })}
        </div>

        {bestStore && (
          <div className="row mt-5">
            <div className="col-12">
              <div className="recommendation-banner p-4 bg-light rounded">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <h3 className="mb-2">💡 Наша рекомендация</h3>
                    <p className="mb-0">
                      На основе анализа по цене, расстоянию и рейтингу, 
                      <strong className="ms-2" style={{ color: bestStore.color }}>
                        {bestStore.logo} {bestStore.name}
                      </strong>
                      {' '}предлагает лучшие условия покупки
                    </p>
                  </div>
                  <button 
                    className="btn btn-primary btn-lg"
                    onClick={() => setShowAnalysis(true)}
                    style={{ backgroundColor: bestStore.color, border: 'none' }}
                  >
                    📊 Полный анализ
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Попапы */}
      {showCart && selectedStore && (
        <CartPopup 
          store={selectedStore}
          onClose={() => {
            setShowCart(false);
            setSelectedStore(null);
          }}
        />
      )}

      {showAnalysis && (
        <AnalysisPopup 
          stores={stores}
          analysis={analysis}
          onClose={() => setShowAnalysis(false)}
        />
      )}
    </div>
  );
};

export default App;
