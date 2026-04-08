import React from 'react';

interface BottomNavProps {
  activeTab: 'home' | 'order' | 'coupons';
  onNavigate: (tab: 'home' | 'order' | 'coupons') => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onNavigate }) => {
  return (
    <nav className="bottom-nav">
      <button
        className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`}
        onClick={() => onNavigate('home')}
      >
        <span className="nav-icon">🏠</span>
        <span className="nav-label">Главная</span>
      </button>

      <button
        className={`nav-btn ${activeTab === 'order' ? 'active' : ''}`}
        onClick={() => onNavigate('order')}
      >
        <span className="nav-icon">🛒</span>
        <span className="nav-label">Заказ</span>
      </button>

      <button
        className={`nav-btn ${activeTab === 'coupons' ? 'active' : ''}`}
        onClick={() => onNavigate('coupons')}
      >
        <span className="nav-icon">🎟️</span>
        <span className="nav-label">Купоны</span>
      </button>
    </nav>
  );
};

export default BottomNav;
