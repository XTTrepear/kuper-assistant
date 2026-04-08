import React from 'react';
import { Store, AnalysisCriteria } from '../types';

interface AnalysisPopupProps {
  stores: Store[];
  analysis: Map<string, AnalysisCriteria>;
  onClose: () => void;
}

const AnalysisPopup: React.FC<AnalysisPopupProps> = ({ stores, analysis, onClose }) => {
  const getRankBadge = (rank: number) => {
    if (rank === 1) return <span className="badge bg-success ms-2">🥇 1 место</span>;
    if (rank === 2) return <span className="badge bg-warning text-dark ms-2">🥈 2 место</span>;
    return <span className="badge bg-secondary ms-2">🥉 3 место</span>;
  };

  const getProgressBarVariant = (score: number) => {
    if (score >= 70) return 'success';
    if (score >= 40) return 'warning';
    return 'danger';
  };

  // Находим лучший магазин
  const bestStoreId = Array.from(analysis.entries()).reduce((best, [id, criteria]) => 
    criteria.totalScore > (analysis.get(best)?.totalScore || 0) ? id : best
  , '');

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <div className="popup-header">
          <h3 className="mb-0">📊 Анализ корзин</h3>
          <button type="button" className="btn-close" onClick={onClose}></button>
        </div>

        <div className="popup-body">
          {stores.map(store => {
            const criteria = analysis.get(store.id);
            if (!criteria) return null;

            const isBest = store.id === bestStoreId;

            return (
              <div 
                key={store.id} 
                className={`analysis-card ${isBest ? 'best-choice' : ''}`}
                style={{ borderLeft: `4px solid ${store.color}` }}
              >
                {isBest && (
                  <div className="best-badge">⭐ Лучший выбор</div>
                )}
                
                <h4 className="store-name" style={{ color: store.color }}>
                  {store.logo} {store.name}
                </h4>

                <div className="criteria-grid">
                  {/* Цена */}
                  <div className="criteria-item">
                    <div className="criteria-header">
                      <span>💰 Цена</span>
                      {getRankBadge(criteria.price.rank)}
                    </div>
                    <div className="criteria-value">
                      <strong>{criteria.price.totalPrice.toFixed(2)} ₽</strong>
                    </div>
                    {criteria.price.savings > 0 && (
                      <small className="text-success">
                        Экономия: {criteria.price.savings.toFixed(2)} ₽
                      </small>
                    )}
                    <div className="progress mt-2" style={{ height: '8px' }}>
                      <div 
                        className={`progress-bar bg-${getProgressBarVariant(criteria.totalScore)}`}
                        role="progressbar"
                        style={{ width: `${criteria.totalScore}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Расстояние */}
                  <div className="criteria-item">
                    <div className="criteria-header">
                      <span>📍 Расстояние</span>
                      {getRankBadge(criteria.distance.rank)}
                    </div>
                    <div className="criteria-value">
                      <strong>{criteria.distance.km} км</strong>
                    </div>
                    <div className="progress mt-2" style={{ height: '8px' }}>
                      <div 
                        className="progress-bar bg-info"
                        role="progressbar"
                        style={{ width: `${(1 - (criteria.distance.km / Math.max(...stores.map(s => s.distance)))) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Рейтинг */}
                  <div className="criteria-item">
                    <div className="criteria-header">
                      <span>⭐ Рейтинг</span>
                      {getRankBadge(criteria.rating.rank)}
                    </div>
                    <div className="criteria-value">
                      <strong>{criteria.rating.score} / 5.0</strong>
                    </div>
                    <div className="progress mt-2" style={{ height: '8px' }}>
                      <div 
                        className="progress-bar bg-warning"
                        role="progressbar"
                        style={{ width: `${(criteria.rating.score / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="total-score mt-3 p-3 bg-light rounded">
                  <div className="d-flex justify-content-between align-items-center">
                    <strong>Общий балл:</strong>
                    <h4 className="mb-0" style={{ color: store.color }}>
                      {criteria.totalScore.toFixed(1)} / 100
                    </h4>
                  </div>
                </div>
              </div>
            );
          })}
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

export default AnalysisPopup;
