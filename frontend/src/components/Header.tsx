import React from 'react';

interface HeaderProps {
  title?: string;
  onBack?: () => void;
  onProfile?: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onBack, onProfile }) => {
  return (
    <header className="app-header">
      <div className="header-container">
        <div className="header-left">
          {onBack ? (
            <button className="btn-back" onClick={onBack}>
              ←
            </button>
          ) : (
            <div className="header-spacer"></div>
          )}
        </div>

        {title && <h1 className="header-title">{title}</h1>}

        <div className="header-right">
          <button className="btn-profile" onClick={onProfile}>
            👤
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
