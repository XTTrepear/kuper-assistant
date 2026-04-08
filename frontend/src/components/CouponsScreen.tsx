import React, { useState } from 'react';
import { Coupon } from '../types';

interface CouponsScreenProps {
  coupons: Coupon[];
}

const CouponsScreen: React.FC<CouponsScreenProps> = ({ coupons }) => {
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [showCopied, setShowCopied] = useState(false);

  const handleCopyCode = (coupon: Coupon) => {
    navigator.clipboard.writeText(coupon.code);
    setActiveCoupon(coupon);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  };

  return (
    <div className="coupons-screen">
      <div className="coupons-header">
        <h2>🎟️ Купоны</h2>
        <p className="coupons-subtitle">Скидки и промокоды для экономии</p>
      </div>

      <div className="coupons-list">
        {coupons.map(coupon => (
          <div key={coupon.id} className="coupon-card">
            <div className="coupon-top">
              <div className="coupon-icon">{coupon.icon}</div>
              <div className="coupon-info">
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
                onClick={() => handleCopyCode(coupon)}
              >
                {showCopied && activeCoupon?.id === coupon.id
                  ? '✓ Скопировано'
                  : 'Копировать'}
              </button>
            </div>

            <div className="coupon-valid">
              Действует до: {coupon.validUntil}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CouponsScreen;
