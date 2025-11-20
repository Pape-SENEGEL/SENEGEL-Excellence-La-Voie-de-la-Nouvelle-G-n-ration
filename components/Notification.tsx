import React, { useState, useEffect } from 'react';

interface NotificationProps {
  message: string;
  onClose: () => void;
}

export const Notification: React.FC<NotificationProps> = ({ message, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true); // Trigger fade in
    const timer = setTimeout(() => {
      handleClose();
    }, 5000); // Auto-dismiss after 5 seconds

    return () => clearTimeout(timer);
  }, [message]);
  
  const handleClose = () => {
      setVisible(false);
      setTimeout(onClose, 300); // Allow time for fade out animation
  }

  return (
    <div className={`fixed bottom-5 right-5 z-50 transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
      <div className="max-w-sm w-full bg-primary text-white rounded-lg shadow-lg p-4 flex items-start space-x-3">
        <div className="flex-shrink-0 text-2xl">💡</div>
        <div className="flex-1 text-sm">
          {message}
        </div>
        <button onClick={handleClose} className="text-white/70 hover:text-white">&times;</button>
      </div>
    </div>
  );
};
