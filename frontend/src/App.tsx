import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { mockStores, mockCoupons, demoProducts } from './data/mockData';
import { Store, ScreenType } from './types';
import Header from './components/Header';
import HomeScreen from './components/HomeScreen';
import ProductComparison from './components/ProductComparison';
import CouponsScreen from './components/CouponsScreen';
import DemoOrder from './components/DemoOrder';
import DemoComparison from './components/DemoComparison';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [selectedDemoIds, setSelectedDemoIds] = useState<string[]>([]);
  const [screenHistory, setScreenHistory] = useState<ScreenType[]>([]);
  const [activeNavTab, setActiveNavTab] = useState<'home' | 'order' | 'coupons'>('home');

  const navigateTo = (screen: ScreenType) => {
    setScreenHistory([...screenHistory, currentScreen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (screenHistory.length > 0) {
      const prevScreen = screenHistory[screenHistory.length - 1];
      setScreenHistory(screenHistory.slice(0, -1));
      setCurrentScreen(prevScreen);
    } else {
      setCurrentScreen('home');
    }
  };

  const handleNavClick = (tab: 'home' | 'order' | 'coupons') => {
    setActiveNavTab(tab);
    switch (tab) {
      case 'home':
        setCurrentScreen('home');
        break;
      case 'order':
        setCurrentScreen('demo-order');
        break;
      case 'coupons':
        setCurrentScreen('coupons');
        break;
    }
  };

  const handleCartClick = (store: Store) => {
    setSelectedStore(store);
    setActiveNavTab('home'); // Остаёмся на главной
    navigateTo('cart');
  };

  const handleComparisonClick = (store: Store) => {
    setSelectedStore(store);
    setActiveNavTab('home'); // Остаёмся на главной
    navigateTo('comparison');
  };

  const handleDemoComparison = (selectedIds: string[]) => {
    setSelectedDemoIds(selectedIds);
    navigateTo('demo-comparison');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            stores={mockStores}
            onCartClick={handleCartClick}
            onComparisonClick={handleComparisonClick}
          />
        );

      case 'cart':
        return selectedStore ? (
          <ProductComparison
            stores={mockStores}
            store={selectedStore}
            onBack={goBack}
          />
        ) : null;

      case 'comparison':
        return selectedStore ? (
          <ProductComparison
            stores={mockStores}
            store={selectedStore}
            onBack={goBack}
          />
        ) : null;

      case 'coupons':
        return <CouponsScreen coupons={mockCoupons} stores={mockStores} />;

      case 'demo-order':
        return (
          <DemoOrder
            demoProducts={demoProducts}
            stores={mockStores}
            onShowComparison={handleDemoComparison}
          />
        );

      case 'demo-comparison':
        return (
          <DemoComparison
            selectedIds={selectedDemoIds}
            demoProducts={demoProducts}
            stores={mockStores}
          />
        );

      case 'profile':
        return (
          <div className="profile-screen">
            <h2>👤 Профиль пользователя</h2>
            <p>Раздел в разработке...</p>
          </div>
        );

      default:
        return null;
    }
  };

  const getHeaderTitle = () => {
    switch (currentScreen) {
      case 'home': return 'Купер Ассистент';
      case 'cart': return selectedStore?.name || 'Корзина';
      case 'comparison': return 'Сравнение цен';
      case 'coupons': return 'Купоны';
      case 'demo-order': return 'Сделать заказ';
      case 'demo-comparison': return 'Сравнение';
      case 'profile': return 'Профиль';
      default: return '';
    }
  };

  const showBackButton = currentScreen !== 'home';

  // Определяем, когда показывать нижнюю навигацию
  const showBottomNav = ['home', 'demo-order', 'coupons'].includes(currentScreen);

  return (
    <div className="App">
      <Header
        title={getHeaderTitle()}
        onBack={showBackButton ? goBack : undefined}
        onProfile={() => navigateTo('profile')}
      />
      <main className="app-main">
        {renderScreen()}
      </main>
      {showBottomNav && (
        <BottomNav activeTab={activeNavTab} onNavigate={handleNavClick} />
      )}
    </div>
  );
};

export default App;
