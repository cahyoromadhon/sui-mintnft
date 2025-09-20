import React from 'react';

const MobileDevNotification: React.FC = () => {
  return (
    <div className="mobile-notification">
      <div className="mobile-notification-content">
        <div className="mobile-notification-icon">🚧</div>
        <h3>Mobile View Under Development</h3>
        <p>Please use a PC or Laptop for the best experience.</p>
      </div>
    </div>
  );
};

export default MobileDevNotification;